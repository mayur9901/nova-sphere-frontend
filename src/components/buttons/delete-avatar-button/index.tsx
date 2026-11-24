"use client";

import { api } from "@/api/api";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useAppDispatch } from "@/store/hooks";
import { setUser } from "@/store/slices/user.slice";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";

const DeleteAvatarButton = () => {
  const dispatch = useAppDispatch();

  const handleDeleteAvatar = async () => {
    try {
      const res: any = await api.user.deleteProfileAvatar({});
      dispatch(setUser(res?.data?.user));
      toast.success(res?.data?.message || "Avatar deleted successfully.");
    } catch (error: any) {
      toast.error(error?.message || "An error accured while delete avatar.");
    }
  };

  return (
    <>
      <AlertDialog>
        <AlertDialogTrigger
          render={
            <Button type="button" variant="outline" className="w-full">
              <Trash2 aria-hidden="true" />
              Remove Avatar
            </Button>
          }
        />

        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action will delete your avatar.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>No</AlertDialogCancel>
            <AlertDialogCancel
              variant={"destructive"}
              onClick={handleDeleteAvatar}
            >
              Yes
            </AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default DeleteAvatarButton;
