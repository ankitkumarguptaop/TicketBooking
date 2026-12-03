import { baseApi } from "@/shared/api/base-api";

type ResetRequestedDto = {
  resend_available_at: string;
};

type ResetRequested = {
  /** ISO date: when "Resend code" unlocks. */
  resendAvailableAt: string;
};

type ConfirmResetRequest = {
  email: string;
  code: string;
  newPassword: string;
};

const resetPasswordApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // Same answer for every email, registered or not.
    requestPasswordReset: build.mutation<ResetRequested, string>({
      query: (email) => ({ url: "/auth/password-reset/request", method: "POST", body: { email } }),
      transformResponse: (dto: ResetRequestedDto) => ({ resendAvailableAt: dto.resend_available_at }),
    }),
    // 204. Every session of the account is signed out, so no cache to update.
    confirmPasswordReset: build.mutation<void, ConfirmResetRequest>({
      query: ({ email, code, newPassword }) => ({
        url: "/auth/password-reset/confirm",
        method: "POST",
        body: { email, code, new_password: newPassword },
      }),
    }),
  }),
});

export const { useRequestPasswordResetMutation, useConfirmPasswordResetMutation } = resetPasswordApi;
