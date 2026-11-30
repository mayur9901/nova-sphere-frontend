export const pageRoutes = {
  public: {
    home: "/",
  },
  auth: {
    login: "/auth/login",
    signup: "/auth/signup",
  },
  user: {
    home: "/user/home",
    profile: "/user/profile",
    chat: (id: string) => `/user/${id}`,
  },
};
