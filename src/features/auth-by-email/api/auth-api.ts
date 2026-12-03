import { toUser, type User, type UserDto } from "@/entities/user";
import { baseApi } from "@/shared/api/base-api";

import type { LoginValues } from "../model/login-schema";
import type { RegisterValues } from "../model/register-schema";

/** The tokens arrive as httpOnly cookies; the body only carries display data. */
type LoginResponseDto = {
  user: UserDto;
  /** ISO date. */
  access_token_expires_at: string;
};

type LoginResponse = {
  user: User;
  /** ISO date. */
  accessTokenExpiresAt: string;
};

type LoginRequest = Pick<LoginValues, "email" | "password">;

type RegisterRequest = Omit<RegisterValues, "confirmPassword">;

type RegisterResponseDto = {
  message: string;
  user_uuid: string;
};

type RegisterResponse = {
  userId: string;
};

const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<LoginResponse, LoginRequest>({
      // Send only what the API accepts: it rejects unknown fields (e.g. rememberMe).
      query: ({ email, password }) => ({ url: "/auth/login", method: "POST", body: { email, password } }),
      transformResponse: (dto: LoginResponseDto) => ({
        user: toUser(dto.user),
        accessTokenExpiresAt: dto.access_token_expires_at,
      }),
      invalidatesTags: ["User", "LoginSession"],
    }),
    // Creates the account only. No cookies, no session: the user signs in
    // separately afterwards, which also proves they remember the password.
    register: build.mutation<RegisterResponse, RegisterRequest>({
      query: ({ fullName, email, phone, password }) => ({
        url: "/auth/register",
        method: "POST",
        body: { full_name: fullName, email, phone, password },
      }),
      transformResponse: (dto: RegisterResponseDto) => ({ userId: dto.user_uuid }),
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;
