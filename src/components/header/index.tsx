"use client";
// shadcn-ui components
import { Button } from "../ui/button";

// assets
import { IMAGES } from "@/assets/images";

// redux store
import { useAppSelector } from "@/store/hooks";

// utils and dependencies
import Image from "next/image";
import Link from "next/link";
import { pageRoutes } from "@/utils/constants/routes";
import LogoutButton from "../buttons/logout-button";

const Header = () => {
  const isAuthenticated = useAppSelector((state) => state.user.isAuthenticated);

  return (
    <>
      <header className="sticky top-0 bg-white shadow-lg p-2 z-10 h-14 flex items-center">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">
            <Link href={"/"} className="flex items-center gap-2">
              <Image
                alt="logo"
                loading="lazy"
                src={IMAGES.logo}
                width={50}
                height={50}
              />
              NovaSphere
            </Link>
          </h1>

          {isAuthenticated ? (
            <>
              <span className="flex gap-2">
                <Button className="p-4 shadow-md bg-green-600 text-white hover:bg-green-700">
                  <Link href={pageRoutes.user.profile}>Profile</Link>
                </Button>
                <LogoutButton />
              </span>
            </>
          ) : (
            <>
              {" "}
              <span className="flex gap-2">
                <Button className="p-4 shadow-md bg-green-600 text-white hover:bg-green-700">
                  <Link href={pageRoutes.auth.login}>Log IN</Link>
                </Button>
                <Button className="p-4 shadow-md bg-green-600 text-white hover:bg-green-700">
                  <Link href={pageRoutes.auth.signup}>Sign UP</Link>
                </Button>
              </span>
            </>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;
