export const pageRoutes = {
  public: {
    home: "/",
  },
  auth: {
    login: "/auth/login",
    signup: "/auth/signup",
    forgotPassword: "/auth/forgot-password",
  },
  user: {
    home: "/user/chat",
    profile: "/user/profile",
    chat: (id: string) => `/user/chat/${id}`,
    createGtoup: "/user/create-group",
  },
};
