import type { UserRole } from "./types";

/** The signed-in user as GET/PATCH /users/me, POST /auth/login and a verification confirm return it. */
export type UserDto = {
  uuid: string;
  email: string;
  full_name: string;
  phone: string;
  role: UserRole;
  email_verified: boolean;
  phone_verified: boolean;
  created_at: string;
};

/** One item of GET /auth/sessions. */
export type LoginSessionDto = {
  uuid: string;
  device_name: string | null;
  user_agent: string | null;
  ip_address: string | null;
  created_at: string;
  last_used_at: string;
  expires_at: string;
  current: boolean;
};
