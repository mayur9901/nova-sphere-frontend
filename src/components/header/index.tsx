"use client";

// shadcn-ui components
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

// assets
import { IMAGES } from "@/assets/images";

// redux store
import { useAppSelector } from "@/store/hooks";

// utils and dependencies
import Image from "next/image";
import Link from "next/link";
import { pageRoutes } from "@/utils/constants/routes";
import { EllipsisVertical } from "lucide-react";

const Header = () => {
  const isAuthenticated = useAppSelector((state) => state.user.isAuthenticated);

  return (
    <>
      <header className="sticky top-0 bg-white shadow-md p-2 z-10 h-14 flex items-center">
        <div className="w-full flex justify-between items-center">
          <h1 className="text-2xl font-bold max-sm:text-xl">
            <Link href={"/"} className="flex items-center gap-2 max-sm:gap-1">
              <Image
                alt="logo"
                loading="lazy"
                src={IMAGES.logo}
                width={50}
                height={50}
                className="max-sm:w-8.75 max-sm:h-8.75"
              />
              NovaSphere
            </Link>
          </h1>

          {isAuthenticated ? (
            <>
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <span className="p-1 h-8 w-8 flex justify-center items-center rounded-full hover:bg-gray-100 cursor-pointer">
                    <EllipsisVertical />
                  </span>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>
                    <Link href={pageRoutes.user.createGtoup} className="w-full">
                      Create Group
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href={pageRoutes.user.profile} className="w-full">
                      Profile
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              {" "}
              <span className="flex gap-2 max-sm:gap-1">
                <Button className="p-4 shadow-md bg-green-600 text-white hover:bg-green-700 max-sm:p-2 max-sm:text-xs">
                  <Link href={pageRoutes.auth.login}>Log IN</Link>
                </Button>
                <Button className="p-4 shadow-md bg-green-600 text-white hover:bg-green-700 max-sm:p-2 max-sm:text-xs">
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
