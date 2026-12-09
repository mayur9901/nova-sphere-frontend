"use client";

import { api } from "@/api/api";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearUser } from "@/store/slices/user.slice";
import { socket } from "@/utils/socket";
import { useEffect } from "react";

const isUnauthorized = (error: unknown): boolean =>
  typeof error === "object" &&
  error !== null &&
  "status" in error &&
  error.status === 401;

let authCheckPromise: Promise<void> | null = null;

const checkAuth = (): Promise<void> => {
  if (!authCheckPromise) {
    authCheckPromise = (async () => {
      try {
        await api.auth.authMe({});
      } catch (error) {
        if (!isUnauthorized(error)) {
          throw error;
        }

        await api.auth.refreshAccessToken({});
        await api.auth.authMe({});
      }
    })().finally(() => {
      authCheckPromise = null;
    });
  }

  return authCheckPromise;
};

const UserAuthProvider = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAppSelector((state) => state.user);

  useEffect(() => {
    if (isAuthenticated) {
      let isCurrent = true;

      checkAuth().catch(() => {
        if (isCurrent) {
          dispatch(clearUser());
        }
      });

      const handleConnect = () => {
        console.log("Connected to the server");
      };

      socket.on("connect", handleConnect);
      socket.connect();

      return () => {
        isCurrent = false;
        socket.off("connect", handleConnect);
        socket.disconnect();
      };
    }
  }, [dispatch, isAuthenticated]);

  return <>{children}</>;
};

export default UserAuthProvider;
