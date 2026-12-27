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
} from "@/components/ui/alert-dialog";
import { useAppDispatch } from "@/store/hooks";
import { deleteGroup } from "@/store/slices/chat.slice";
import { pageRoutes } from "@/utils/constants/routes";
import { apiAsyncHandler } from "@/utils/helpers";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const DeleteGroupDialog = ({
  isDialogOpen,
  setDialogOpen,
  chatId,
}: {
  isDialogOpen: boolean;
  setDialogOpen: (open: boolean) => void;
  chatId: string;
}) => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleDeleteGroup = () => {
    apiAsyncHandler(
      async () => {
        await api.chat.deleteGroup({ data: { chatId } });
        dispatch(deleteGroup());
        router.push(pageRoutes.user.home);
      },
      (error: any) => {
        toast.error(error?.message || "An error accured while delete group.");
      },
    );
    setDialogOpen(false);
  };

  return (
    <AlertDialog open={isDialogOpen} onOpenChange={setDialogOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action will delete group.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>No</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDeleteGroup}
            variant={"destructive"}
          >
            Yes
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteGroupDialog;
