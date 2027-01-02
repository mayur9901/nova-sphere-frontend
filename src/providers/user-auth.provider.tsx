"use client";

import { api } from "@/api/api";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearUser } from "@/store/slices/user.slice";
import { pageRoutes } from "@/utils/constants/routes";
import { socket } from "@/utils/socket";
import { usePathname, useRouter } from "next/navigation";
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
  const {
    isAuthenticated,
    user: { id: userId },
  } = useAppSelector((state) => state.user);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const isAuthRoute = pathname.startsWith("/auth");
    const isUserRoute = pathname.startsWith("/user");
    const isRootPath = pathname === "/";

    if ((isAuthRoute || isRootPath) && isAuthenticated) {
      router.push(pageRoutes.user.home);
    }

    if (isUserRoute && !isAuthenticated) {
      router.push(pageRoutes.auth.login);
    }
  }, [isAuthenticated, pathname, router]);

  // Check authentication
  useEffect(() => {
    if (!isAuthenticated) return;

    let isCurrent = true;

    checkAuth().catch(() => {
      if (isCurrent) {
        dispatch(clearUser());
      }
    });

    return () => {
      isCurrent = false;
    };
  }, [dispatch, isAuthenticated]);

  // Socket connection
  useEffect(() => {
    if (!isAuthenticated) return;

    const handleConnect = () => {
      console.log("Connected to the server");
    };

    socket.on("connect", handleConnect);
    socket.connect();

    return () => {
      socket.off("connect", handleConnect);
      socket.disconnect();
    };
  }, [isAuthenticated, userId]);

  return <>{children}</>;
};

export default UserAuthProvider;
