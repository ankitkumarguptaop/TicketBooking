import { baseApi } from "@/shared/api/base-api";

import { dummyNotificationPreferences } from "../lib/dummy-notification-preferences";
import { toLoginSession, toUser } from "../lib/to-user";
import type { LoginSession, NotificationPreferenceKey, NotificationPreferences, User } from "../model/types";
import type { LoginSessionDto, UserDto } from "../model/user-dto";

export const userApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** The signed-in user. A 401 here just means "not signed in". */
    getMe: build.query<User, void>({
      query: () => "/users/me",
      transformResponse: (dto: UserDto) => toUser(dto),
      providesTags: ["User"],
    }),
    getLoginSessions: build.query<LoginSession[], void>({
      query: () => "/auth/sessions",
      transformResponse: (dtos: LoginSessionDto[]) => dtos.map(toLoginSession),
      providesTags: ["LoginSession"],
    }),
    // Still dummy: the API has no notification-preferences endpoint yet.
    getNotificationPreferences: build.query<NotificationPreferences, void>({
      queryFn: async () => ({ data: dummyNotificationPreferences }),
      providesTags: ["NotificationPreferences"],
    }),
  }),
});

export const { useGetMeQuery, useGetNotificationPreferencesQuery, useGetLoginSessionsQuery } = userApi;

export const currentUserUpdated = (user: User) => userApi.util.upsertQueryData("getMe", undefined, user);

export const notificationPreferenceChanged = (key: NotificationPreferenceKey, enabled: boolean) =>
  userApi.util.updateQueryData("getNotificationPreferences", undefined, (draft) => {
    draft[key] = enabled;
  });
