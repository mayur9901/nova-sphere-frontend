"use client";

import { api } from "@/api/api";
import {
  AlertDialog,
  AlertDialogAction,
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
import { clearUser } from "@/store/slices/user.slice";
import { pageRoutes } from "@/utils/constants/routes";
import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const DeleteAccountButton = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleDeleteUser = async () => {
    try {
      const res: any = await api.user.deleteProfile({});

      dispatch(clearUser());
      router.push(pageRoutes.auth.login);
      router.refresh();
      toast.success(res?.data?.message || "Accound deleted successfully.");
    } catch (error: any) {
      toast.error(error?.message || "An error accured while delete profile.");
    }
  };

  return (
    <>
      <AlertDialog>
        <AlertDialogTrigger
          render={
            <Button
              type="button"
              variant="destructive"
              className="w-full"
            >
              <Trash2 aria-hidden="true" />
              Delete Account
            </Button>
          }
        />
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your
              account from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction variant={"destructive"} onClick={handleDeleteUser}>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default DeleteAccountButton;
