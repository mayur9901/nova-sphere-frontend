"use client";

import ChatInfoDialog from "@/components/dialogs/chat-info";
import ClearChatDialog from "@/components/dialogs/clear-chat";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EllipsisVertical } from "lucide-react";
import { useState } from "react";

const ChatMenu = ({ chatId }: { chatId: string }) => {
  const [isChatInfoOpen, setIsChatInfoOpen] = useState<boolean>(false);
  const [isClearChatOpen, setIsClearChatOpen] = useState<boolean>(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <span className="p-1 h-8 w-8 flex justify-center items-center rounded-full hover:bg-gray-100 cursor-pointer">
            <EllipsisVertical />
          </span>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => setIsChatInfoOpen(true)}>
            Chat Info
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setIsClearChatOpen(true)}>
            Clear Chat
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ChatInfoDialog
        isDialogOpen={isChatInfoOpen}
        setDialogOpen={setIsChatInfoOpen}
      />

      <ClearChatDialog
        isDialogOpen={isClearChatOpen}
        setDialogOpen={setIsClearChatOpen}
        chatId={chatId}
      />
    </>
  );
};

export default ChatMenu;
