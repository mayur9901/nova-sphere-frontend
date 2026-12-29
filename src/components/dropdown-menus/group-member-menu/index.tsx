"use client";

import { api } from "@/api/api";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAppDispatch } from "@/store/hooks";
import {
  changeMemberRole,
  ChatMembers,
  removeGroupMember,
} from "@/store/slices/chat.slice";
import { apiAsyncHandler } from "@/utils/helpers";
import { ReactNode } from "react";
import { toast } from "sonner";

const GroupMemberMenu = ({
  children,
  memberRole,
  memberId,
  chatId,
  isAdmin,
  myself,
}: {
  children: ReactNode;
  memberRole: "member" | "admin";
  memberId: string;
  chatId: string;
  isAdmin: boolean;
  myself: ChatMembers;
}) => {
  const dispatch = useAppDispatch();

  const handleChangeRole = () => {
    apiAsyncHandler(
      async () => {
        const changeRoleTo = memberRole === "admin" ? "member" : "admin";
        await api.chat.changeGroupMemberRole({
          data: { role: changeRoleTo, memberId, chatId },
        });
        dispatch(changeMemberRole({ memberId, role: changeRoleTo }));
        toast.success("Group member role changed successfully.");
      },
      (error: any) => {
        toast.error(
          error?.message || "An error accured while changing member role.",
        );
      },
    );
  };

  const handleRemoveMember = () => {
    apiAsyncHandler(
      async () => {
        await api.chat.removeGroupMember({ data: { chatId, memberId } });
        dispatch(removeGroupMember({ memberId }));
        toast.success("Member removed successfully.");
      },
      (error: any) => {
        toast.error(error?.message || "Failed to remove member.");
      },
    );
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="w-full flex items-center gap-3">
        {children}
      </DropdownMenuTrigger>
      {memberId !== myself.user.id && isAdmin && (
        <DropdownMenuContent className="w-50">
          {isAdmin && (
            <DropdownMenuItem onClick={handleChangeRole}>
              {memberRole === "admin"
                ? "Change role to member"
                : "Change role to admin"}
            </DropdownMenuItem>
          )}

          {isAdmin && (
            <DropdownMenuItem onClick={handleRemoveMember}>
              Remove member
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      )}
    </DropdownMenu>
  );
};

export default GroupMemberMenu;
