"use client";

import { api } from "@/api/api";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { updateGroupInfo } from "@/store/slices/chat.slice";
import { apiAsyncHandler } from "@/utils/helpers";
import { ImagePlus, Users } from "lucide-react";
import Image from "next/image";
import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

const EditGroupInfoDialog = ({
  chatId,
  isDialogOpen,
  setDialogOpen,
}: {
  chatId: string;
  isDialogOpen: boolean;
  setDialogOpen: (open: boolean) => void;
}) => {
  const dispatch = useAppDispatch();
  const currentChat = useAppSelector((state) => state.chat.currentChat);
  const [groupName, setGroupName] = useState(currentChat.groupName ?? "");
  const [avatar, setAvatar] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(
    currentChat.groupAvatarUrl,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const avatarPreviewUrl = useRef<string | null>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const clearAvatarPreview = () => {
    if (avatarPreviewUrl.current) {
      URL.revokeObjectURL(avatarPreviewUrl.current);
      avatarPreviewUrl.current = null;
    }
  };

  useEffect(
    () => () => {
      if (avatarPreviewUrl.current) {
        URL.revokeObjectURL(avatarPreviewUrl.current);
      }
    },
    [],
  );

  const handleOpenChange = (open: boolean) => {
    setDialogOpen(open);
    if (!open) {
      clearAvatarPreview();
    }
  };

  const handleSelectAvatar = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file.");
      event.currentTarget.value = "";
      return;
    }

    clearAvatarPreview();
    const previewUrl = URL.createObjectURL(file);
    avatarPreviewUrl.current = previewUrl;
    setAvatar(file);
    setAvatarPreview(previewUrl);
    event.currentTarget.value = "";
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedGroupName = groupName.trim();
    if (!trimmedGroupName) {
      toast.error("Group name cannot be empty.");
      return;
    }

    if (!avatar && trimmedGroupName === (currentChat.groupName ?? "").trim()) {
      return;
    }

    setIsSubmitting(true);
    void apiAsyncHandler(
      async () => {
        const formData = new FormData();
        formData.append("chatId", chatId);
        formData.append("groupName", trimmedGroupName);
        if (avatar) {
          formData.append("avatar", avatar);
        }

        const response: any = await api.chat.editGroupInfo({ data: formData });
        const updatedGroup = response?.data?.updatedGroupInfo;
        const returnedAvatarUrl = updatedGroup?.groupAvatarUrl;

        dispatch(
          updateGroupInfo({
            groupName: updatedGroup?.groupName ?? trimmedGroupName,
            groupAvatarUrl:
              typeof returnedAvatarUrl === "string"
                ? returnedAvatarUrl
                : currentChat.groupAvatarUrl,
          }),
        );
        handleOpenChange(false);
      },
      (error: any) => {
        toast.error(error?.message || "Unable to update group info.");
      },
      () => setIsSubmitting(false),
    );
  };

  return (
    <Dialog open={isDialogOpen} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Group Info</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={() => avatarInputRef.current?.click()}
              aria-label="Change group profile picture"
              className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-green-300"
            >
              {avatarPreview ? (
                <Image
                  src={avatarPreview}
                  alt="Group profile"
                  height={80}
                  width={80}
                  unoptimized
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="flex flex-col items-center text-xs">
                  <Users />
                  <ImagePlus size={14} />
                </span>
              )}
            </button>
            <input
              ref={avatarInputRef}
              type="file"
              accept="image/*"
              onChange={handleSelectAvatar}
              className="hidden"
            />
            <span className="text-sm text-muted-foreground">
              Change group profile picture
            </span>
          </div>
          <Input
            id="group-name"
            value={groupName}
            onChange={(event) => setGroupName(event.target.value)}
            placeholder="Group name"
            aria-label="Group name"
            className="shadow-sm focus-visible:ring-green-200"
          />
          <Button
            type="submit"
            disabled={
              isSubmitting ||
              (!avatar &&
                groupName.trim() === (currentChat.groupName ?? "").trim())
            }
            className="bg-green-600 text-white hover:bg-green-700"
          >
            {isSubmitting ? "Saving..." : "Save changes"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditGroupInfoDialog;
