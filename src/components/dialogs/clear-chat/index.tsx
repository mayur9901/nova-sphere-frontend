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
import { clearChat } from "@/store/slices/chat.slice";
import { apiAsyncHandler } from "@/utils/helpers";
import { toast } from "sonner";

const ClearChatDialog = ({
  isDialogOpen,
  setDialogOpen,
  chatId,
}: {
  isDialogOpen: boolean;
  setDialogOpen: (open: boolean) => void;
  chatId: string;
}) => {
  const dispatch = useAppDispatch();

  const handleClearChat = async () => {
    apiAsyncHandler(
      async () => {
        await api.chat.clearChat({ data: { chatId } });
        dispatch(clearChat());
      },
      (error: any) => {
        toast.error(error.message || "An error accured while clear chat.");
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
            This will delete all messages for all chat members.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>No</AlertDialogCancel>
          <AlertDialogAction variant={"destructive"} onClick={handleClearChat}>
            Yes
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ClearChatDialog;
