import { baseApi } from "@/shared/api/base-api";

type CodeSentDto = {
  resend_available_at: string;
};

type CodeSent = {
  /** ISO date: when "Resend code" unlocks. */
  resendAvailableAt: string;
};

type ChangePasswordRequest = {
  code: string;
  newPassword: string;
};

const changePasswordApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // Goes to the signed-in account's own email.
    sendChangePasswordCode: build.mutation<CodeSent, void>({
      query: () => ({ url: "/users/me/password/code", method: "POST" }),
      transformResponse: (dto: CodeSentDto) => ({ resendAvailableAt: dto.resend_available_at }),
    }),
    // Every OTHER device is signed out: refresh the "Active sessions" list.
    changePassword: build.mutation<void, ChangePasswordRequest>({
      query: ({ code, newPassword }) => ({
        url: "/users/me/password",
        method: "POST",
        body: { code, new_password: newPassword },
      }),
      invalidatesTags: ["LoginSession"],
    }),
  }),
});

export const { useSendChangePasswordCodeMutation, useChangePasswordMutation } = changePasswordApi;
