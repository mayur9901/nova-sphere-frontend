import client, { METHODS } from "./client";

export const api = {
  auth: {
    signup: ({ data, ...configs }: { data: any; [key: string]: any }) =>
      client({
        method: METHODS.POST,
        url: "/api/auth/signup",
        data,
        ...configs,
      }),
    login: ({ data, ...configs }: { data: any; [key: string]: any }) =>
      client({
        method: METHODS.POST,
        url: "/api/auth/login",
        data,
        ...configs,
      }),
    logout: ({ ...configs }: { [key: string]: any }) =>
      client({
        method: METHODS.GET,
        url: "/api/auth/logout",
        ...configs,
      }),
    sendOtp: ({ data, ...configs }: { data: any; [key: string]: any }) =>
      client({
        method: METHODS.POST,
        url: "/api/auth/send-otp",
        data,
        ...configs,
      }),
    authMe: ({ ...configs }: { [key: string]: any }) =>
      client({
        method: METHODS.GET,
        url: "/api/auth/auth-user",
        ...configs,
      }),
    refreshAccessToken: ({ ...configs }: { [key: string]: any }) =>
      client({
        method: METHODS.POST,
        url: "/api/auth/refresh-token",
        ...configs,
      }),
  },
};
