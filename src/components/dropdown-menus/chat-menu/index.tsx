"use client";

import ChatInfoDialog from "@/components/dialogs/chat-info";
import ClearChatDialog from "@/components/dialogs/clear-chat";
import DeleteGroupDialog from "@/components/dialogs/delete-group";
import AddGroupMemberDialog from "@/components/dialogs/add-group-member";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChatMembers } from "@/store/slices/chat.slice";
import { EllipsisVertical } from "lucide-react";
import { useState } from "react";
import LeaveGroupDialog from "@/components/dialogs/leave-group";
import EditGroupInfoDialog from "@/components/dialogs/edit-group-info";

const ChatMenu = ({
  chatId,
  chatType,
  isAdmin,
  myself,
}: {
  chatId: string;
  chatType: "private" | "group";
  isAdmin: boolean;
  myself: ChatMembers;
}) => {
  const [isChatInfoOpen, setIsChatInfoOpen] = useState<boolean>(false);
  const [isClearChatOpen, setIsClearChatOpen] = useState<boolean>(false);
  const [isDeleteGroupOpen, setIsDeleteGroupOpen] = useState<boolean>(false);
  const [isAddGroupMemberOpen, setIsAddGroupMemberOpen] =
    useState<boolean>(false);
  const [isLeaveGroupOpen, setIsLeaveGroupOpen] = useState<boolean>(false);
  const [isEditGroupInfoOpen, setIsEditGroupInfoOpen] =
    useState<boolean>(false);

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

          {chatType === "group" && isAdmin && (
            <DropdownMenuItem onClick={() => setIsAddGroupMemberOpen(true)}>
              Add member
            </DropdownMenuItem>
          )}

          {chatType === "group" && isAdmin && (
            <DropdownMenuItem onClick={() => setIsEditGroupInfoOpen(true)}>
              Edit group info
            </DropdownMenuItem>
          )}

          {((chatType === "group" && isAdmin) || chatType === "private") && (
            <DropdownMenuItem onClick={() => setIsClearChatOpen(true)}>
              Clear Chat
            </DropdownMenuItem>
          )}

          {chatType === "group" && isAdmin && (
            <DropdownMenuItem onClick={() => setIsDeleteGroupOpen(true)}>
              Delete Group
            </DropdownMenuItem>
          )}

          {chatType === "group" && (
            <DropdownMenuItem onClick={() => setIsLeaveGroupOpen(true)}>
              Leave Group
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      <ChatInfoDialog
        isDialogOpen={isChatInfoOpen}
        setDialogOpen={setIsChatInfoOpen}
        isAdmin={isAdmin}
        myself={myself}
      />

      <ClearChatDialog
        isDialogOpen={isClearChatOpen}
        setDialogOpen={setIsClearChatOpen}
        chatId={chatId}
      />

      <DeleteGroupDialog
        isDialogOpen={isDeleteGroupOpen}
        setDialogOpen={setIsDeleteGroupOpen}
        chatId={chatId}
      />

      <AddGroupMemberDialog
        isDialogOpen={isAddGroupMemberOpen}
        setDialogOpen={setIsAddGroupMemberOpen}
        chatId={chatId}
      />

      <LeaveGroupDialog
        isDialogOpen={isLeaveGroupOpen}
        setDialogOpen={setIsLeaveGroupOpen}
        chatId={chatId}
      />

      {isEditGroupInfoOpen && (
        <EditGroupInfoDialog
          chatId={chatId}
          isDialogOpen={isEditGroupInfoOpen}
          setDialogOpen={setIsEditGroupInfoOpen}
        />
      )}
    </>
  );
};

export default ChatMenu;
