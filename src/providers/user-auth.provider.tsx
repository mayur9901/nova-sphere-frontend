"use client";

import { api } from "@/api/api";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearUser } from "@/store/slices/user.slice";
import { useEffect } from "react";

const UserAuthProvider = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAppSelector((state) => state.user);

  useEffect(() => {
    const isUserRoute = window.location.pathname.startsWith("/user");
    if (isAuthenticated && !isUserRoute) {
      (async () => {
        try {
          await api.auth.authMe({});
        } catch {
          dispatch(clearUser());
        }
      })();
    }
  }, [dispatch, isAuthenticated]);

  return <>{children}</>;
};

export default UserAuthProvider;
