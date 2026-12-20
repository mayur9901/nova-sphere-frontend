import { api } from "@/api/api";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MessageAttachments } from "@/store/slices/chat.slice";
import { apiAsyncHandler } from "@/utils/helpers";
import { Copy, Download, Trash } from "lucide-react";
import { ReactNode, useState } from "react";
import { toast } from "sonner";

const MessageMenu = ({
  children,
  senderId,
  userId,
  file,
  text,
  contentType,
  messageId,
}: {
  children: ReactNode;
  senderId: string;
  userId: string;
  file?: MessageAttachments;
  text?: string;
  contentType: "file" | "text";
  messageId: string;
}) => {
  const [downloading, setDownloading] = useState(false);

  // Download file
  const handleDownload = async () => {
    apiAsyncHandler(
      async () => {
        if (!file) return;
        setDownloading(true);
        const res = await fetch(file.fileUrl);
        const blob = await res.blob();
        const blobUrl = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = file.fileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(blobUrl);
      },
      (err: any) => {
        toast.error(err?.message || "Failed to download file");
      },
      () => {
        setDownloading(false);
      },
    );
  };

  // Copy text
  const handleCopyText = async () => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
  };

  // Delete message
  const handleDeleteMessage = async () => {
    apiAsyncHandler(async () => {
      await api.chat.deleteMessage({ data: { messageId } });
    });
  };

  // Delete file
  const handleDeleteFile = async () => {
    apiAsyncHandler(async () => {
      await api.chat.deleteMessageFile({
        data: { fileId: file?.id, messageId },
      });
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="w-full flex items-baseline">{children}</DropdownMenuTrigger>
      <DropdownMenuContent className="w-40">
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={handleCopyText}>
            <Copy /> Copy Message
          </DropdownMenuItem>

          {contentType === "file" && (
            <DropdownMenuItem disabled={downloading} onClick={handleDownload}>
              <Download /> Download
            </DropdownMenuItem>
          )}

          {senderId === userId && contentType === "file" && (
            <DropdownMenuItem onClick={handleDeleteFile}>
              <Trash /> Delete File
            </DropdownMenuItem>
          )}

          {senderId === userId && (
            <DropdownMenuItem onClick={handleDeleteMessage}>
              <Trash /> Delete
            </DropdownMenuItem>
          )}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default MessageMenu;
