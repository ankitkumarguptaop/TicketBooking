import { currentUserUpdated, toUser, type User, type UserDto } from "@/entities/user";
import { baseApi } from "@/shared/api/base-api";

import type {
  CodeSent,
  CodeSentDto,
  VerificationChannel,
  VerificationScope,
  VerificationStatus,
  VerificationStatusDto,
} from "../model/types";

const toVerificationStatus = (dto: VerificationStatusDto): VerificationStatus => ({
  email: dto.email,
  phone: dto.phone,
  emailVerified: dto.email_verified,
  phoneVerified: dto.phone_verified,
});

type SendRequest = {
  scope: VerificationScope;
  channel: VerificationChannel;
};

type ConfirmRequest = {
  channel: VerificationChannel;
  code: string;
};

const basePath: Record<VerificationScope, string> = {
  registration: "/auth/verification",
  account: "/users/me/verification",
};

const verifyOtpApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // Sign-up only: who is verifying, read from the verification cookie.
    getRegistrationVerificationStatus: build.query<VerificationStatus, void>({
      query: () => "/auth/verification/status",
      transformResponse: toVerificationStatus,
    }),
    sendVerificationCode: build.mutation<CodeSent, SendRequest>({
      query: ({ scope, channel }) => ({ url: `${basePath[scope]}/${channel}/send`, method: "POST" }),
      transformResponse: (dto: CodeSentDto) => ({
        sentTo: dto.sent_to,
        expiresAt: dto.expires_at,
        resendAvailableAt: dto.resend_available_at,
      }),
    }),
    // Answers with the new status. Writing it into the status cache moves
    // the sign-up screen to the next step without another request.
    confirmRegistrationCode: build.mutation<VerificationStatus, ConfirmRequest>({
      query: ({ channel, code }) => ({
        url: `${basePath.registration}/${channel}/confirm`,
        method: "POST",
        body: { code },
      }),
      transformResponse: toVerificationStatus,
      async onQueryStarted(_request, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(verifyOtpApi.util.upsertQueryData("getRegistrationVerificationStatus", undefined, data));
        } catch {
          // The form shows the error from the mutation hook.
        }
      },
    }),
    // Answers with the updated user. Writing it into the getMe cache flips the
    // badge and lets the guard move on, without another request.
    confirmAccountCode: build.mutation<User, ConfirmRequest>({
      query: ({ channel, code }) => ({
        url: `${basePath.account}/${channel}/confirm`,
        method: "POST",
        body: { code },
      }),
      transformResponse: (dto: UserDto) => toUser(dto),
      async onQueryStarted(_request, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(currentUserUpdated(data));
        } catch {
          // The form shows the error from the mutation hook.
        }
      },
    }),
  }),
});

export const {
  useGetRegistrationVerificationStatusQuery,
  useSendVerificationCodeMutation,
  useConfirmRegistrationCodeMutation,
  useConfirmAccountCodeMutation,
} = verifyOtpApi;
