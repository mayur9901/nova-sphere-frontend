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
    forgotPassword: ({ data, ...configs }: { data: any; [key: string]: any }) =>
      client({
        method: METHODS.POST,
        url: "/api/auth/forgot-password",
        data,
        ...configs,
      }),
  },
  user: {
    updateProfile: ({ data, ...configs }: { data: any; [key: string]: any }) =>
      client({
        method: METHODS.PATCH,
        url: "/api/user/update-profile",
        data,
        ...configs,
      }),
    deleteProfileAvatar: ({ ...configs }: { [key: string]: any }) =>
      client({
        method: METHODS.DELETE,
        url: "/api/user/delete-profile-avatar",
        ...configs,
      }),
    changePassword: ({ data, ...configs }: { data: any; [key: string]: any }) =>
      client({
        method: METHODS.PATCH,
        url: "/api/user/change-password",
        data,
        ...configs,
      }),
    deleteProfile: ({ ...configs }: { [key: string]: any }) =>
      client({
        method: METHODS.DELETE,
        url: "/api/user/delete-profile",
        ...configs,
      }),
  },
  chat: {
    searchUser: ({
      params,
      ...configs
    }: {
      params: object;
      [key: string]: any;
    }) =>
      client({
        method: METHODS.GET,
        url: "/api/user/search",
        params,
        ...configs,
      }),
    getPrivateChatInfo: ({
      data,
      ...configs
    }: {
      data: any;
      [key: string]: any;
    }) =>
      client({
        method: METHODS.POST,
        url: "/api/user/get-private-chat",
        data,
        ...configs,
      }),
    getChatInfoByChatId: ({
      data,
      ...configs
    }: {
      data: any;
      [key: string]: any;
    }) =>
      client({
        method: METHODS.POST,
        url: "/api/user/get-private-chat-by-id",
        data,
        ...configs,
      }),
    sendMessage: ({ data, ...configs }: { data: any; [key: string]: any }) =>
      client({
        method: METHODS.POST,
        url: "/api/user/send-message",
        data,
        ...configs,
      }),
    getChats: ({ ...configs }: { [key: string]: any }) =>
      client({
        method: METHODS.GET,
        url: "/api/user/get-chats",
        ...configs,
      }),
    addNewMessageRead: ({
      data,
      ...configs
    }: {
      data: any;
      [key: string]: any;
    }) =>
      client({
        method: METHODS.POST,
        url: "/api/user/add-new-message-read",
        data,
        ...configs,
      }),
    deleteMessage: ({ data, ...configs }: { data: any; [key: string]: any }) =>
      client({
        method: METHODS.DELETE,
        url: "/api/user/delete-message",
        data,
        ...configs,
      }),
    deleteMessageFile: ({
      data,
      ...configs
    }: {
      data: any;
      [key: string]: any;
    }) =>
      client({
        method: METHODS.DELETE,
        url: "/api/user/delete-message-file",
        data,
        ...configs,
      }),
    createGroup: ({ data, ...configs }: { data: any; [key: string]: any }) =>
      client({
        method: METHODS.POST,
        url: "/api/user/create-group",
        data,
        ...configs,
      }),
    clearChat: ({ data, ...configs }: { data: any; [key: string]: any }) =>
      client({
        method: METHODS.DELETE,
        url: "/api/user/clear-chat",
        data,
        ...configs,
      }),
    deleteGroup: ({ data, ...configs }: { data: any; [key: string]: any }) =>
      client({
        method: METHODS.DELETE,
        url: "/api/user/delete-group",
        data,
        ...configs,
      }),
    changeGroupMemberRole: ({
      data,
      ...configs
    }: {
      data: any;
      [key: string]: any;
    }) =>
      client({
        method: METHODS.PATCH,
        url: "/api/user/change-group-member-role",
        data,
        ...configs,
      }),
    addMemberInGroup: ({
      data,
      ...configs
    }: {
      data: any;
      [key: string]: any;
    }) =>
      client({
        method: METHODS.POST,
        url: "/api/user/add-member-in-group",
        data,
        ...configs,
      }),
    leaveGroup: ({ data, ...configs }: { data: any; [key: string]: any }) =>
      client({
        method: METHODS.POST,
        url: "/api/user/leave-group",
        data,
        ...configs,
      }),
    removeGroupMember: ({
      data,
      ...configs
    }: {
      data: any;
      [key: string]: any;
    }) =>
      client({
        method: METHODS.POST,
        url: "/api/user/remove-group-member",
        data,
        ...configs,
      }),
    editGroupInfo: ({ data, ...configs }: { data: any; [key: string]: any }) =>
      client({
        method: METHODS.PATCH,
        url: "/api/user/edit-group-info",
        data,
        ...configs,
      }),
  },
};
