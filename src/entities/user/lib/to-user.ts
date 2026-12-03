import type { LoginSession, User } from "../model/types";
import type { LoginSessionDto, UserDto } from "../model/user-dto";

/** Maps the API shape to the one the UI (and the saved copy in localStorage) uses. */
export function toUser(dto: UserDto): User {
  return {
    id: dto.uuid,
    email: dto.email,
    fullName: dto.full_name,
    phone: dto.phone,
    role: dto.role,
    createdAt: dto.created_at,
    emailVerified: dto.email_verified,
    phoneVerified: dto.phone_verified,
  };
}

export function toLoginSession(dto: LoginSessionDto): LoginSession {
  return {
    id: dto.uuid,
    deviceName: dto.device_name,
    userAgent: dto.user_agent,
    ipAddress: dto.ip_address,
    createdAt: dto.created_at,
    lastUsedAt: dto.last_used_at,
    expiresAt: dto.expires_at,
    current: dto.current,
  };
}
