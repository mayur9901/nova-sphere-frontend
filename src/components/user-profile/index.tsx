"use client";

import Image from "next/image";
import { AtSign, Mail, UserRound } from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import DeleteAccountButton from "../buttons/delete-account";
import ChangePasswordForm from "../forms/change-password-from";
import { useState } from "react";
import EditProfileForm from "../forms/edit-profile-form";
import DeleteAvatarButton from "../buttons/delete-avatar-button";
import LogoutButton from "../buttons/logout-button";

const getInitials = (name: string, username: string): string => {
  const words = (name || username).trim().split(/\s+/).filter(Boolean);

  if (words.length > 1) {
    return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
  }

  return words[0]?.slice(0, 2).toUpperCase() || "U";
};

const UserProfile = () => {
  const user = useAppSelector((state) => state.user.user);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);

  const name = user.name;
  const username = user.username;
  const email = user.email;
  const avatar = user.avatarUrl;
  const displayName = name || username || "Your profile";

  const toggleChangePasswordOpen = () => {
    setIsChangePasswordOpen((prev) => !prev);
  };

  const toggleEditProfileOpen = () => {
    setIsEditProfileOpen((prev) => !prev);
  };

  return (
    <main className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center bg-muted/30 px-4 py-10">
      <Card className="w-full max-w-xl">
        <CardHeader className="gap-5 bg-linear-to-r from-primary/10 via-primary/5 to-transparent p-6 sm:p-8">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <div className="relative flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary/10 text-2xl font-semibold text-primary ring-4 ring-background">
              {avatar ? (
                <Image
                  src={avatar}
                  alt={`${displayName}'s avatar`}
                  fill
                  loading="eager"
                  sizes="96px"
                  unoptimized
                  className="object-cover"
                />
              ) : (
                getInitials(name, username)
              )}
            </div>

            <div className="min-w-0">
              <CardTitle className="text-2xl font-semibold">
                {displayName}
              </CardTitle>
              <CardDescription className="mt-1">
                {username ? `@${username}` : "User profile"}
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="grid gap-3 p-6 sm:p-8">
          <h2 className="text-sm font-semibold text-muted-foreground">
            Account details
          </h2>

          <div className="grid gap-3 sm:grid-cols-2">
            {/* Name */}
            <div className="flex min-w-0 items-center gap-3 rounded-lg border bg-background p-4">
              <UserRound
                aria-hidden="true"
                className="size-5 shrink-0 text-muted-foreground"
              />
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Name</p>
                <p className="truncate text-sm font-medium">
                  {name || "Not provided"}
                </p>
              </div>
            </div>

            {/* Username */}
            <div className="flex min-w-0 items-center gap-3 rounded-lg border bg-background p-4">
              <AtSign
                aria-hidden="true"
                className="size-5 shrink-0 text-muted-foreground"
              />
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Username</p>
                <p className="truncate text-sm font-medium">
                  {username ? `@${username}` : "Not provided"}
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex min-w-0 items-center gap-3 rounded-lg border bg-background p-4 sm:col-span-2">
              <Mail
                aria-hidden="true"
                className="size-5 shrink-0 text-muted-foreground"
              />
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="truncate text-sm font-medium">
                  {email || "Not provided"}
                </p>
              </div>
            </div>
          </div>

          {/* Profile actions */}
          <div className="grid gap-3 border-t pt-5 sm:grid-cols-2">
            <EditProfileForm
              isModalOpen={isEditProfileOpen}
              handleModalOpen={toggleEditProfileOpen}
            />

            <DeleteAvatarButton />

            <ChangePasswordForm
              isModalOpen={isChangePasswordOpen}
              handleModalOpen={toggleChangePasswordOpen}
            />

            <LogoutButton />

            <DeleteAccountButton />
          </div>
        </CardContent>
      </Card>
    </main>
  );
};

export default UserProfile;
