"use client";

import { api } from "@/api/api";
import SearchUserInput from "@/components/inputs/search-user";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addGroupMember, ChatMembers } from "@/store/slices/chat.slice";
import { apiAsyncHandler } from "@/utils/helpers";
import { User } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";

interface SearchUser {
  id: string;
  name: string;
  username: string;
  avatarUrl: string | null;
}

const AddGroupMemberDialog = ({
  chatId,
  isDialogOpen,
  setDialogOpen,
}: {
  chatId: string;
  isDialogOpen: boolean;
  setDialogOpen: (open: boolean) => void;
}) => {
  const dispatch = useAppDispatch();
  const groupMembers = useAppSelector(
    (state) => state.chat.currentChatMembers,
  );
  const [searchedUsers, setSearchedUsers] = useState<SearchUser[]>([]);
  const [selectedUser, setSelectedUser] = useState<SearchUser | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const existingMemberIds = new Set(
    groupMembers.map((member) => member.user.id),
  );
  const availableUsers = searchedUsers.filter(
    (user) => !existingMemberIds.has(user.id),
  );

  const handleOpenChange = (open: boolean) => {
    setDialogOpen(open);
    if (!open) {
      setSearchedUsers([]);
      setSelectedUser(null);
    }
  };

  const handleAddMember = () => {
    if (!selectedUser || existingMemberIds.has(selectedUser.id)) {
      return;
    }

    setIsSubmitting(true);
    void apiAsyncHandler(
      async () => {
        await api.chat.addMemberInGroup({
          data: { chatId, memberId: selectedUser.id },
        });

        const member: ChatMembers = {
          role: "member",
          user: { ...selectedUser, lastSeen: null },
        };
        dispatch(addGroupMember(member));
        toast.success("Member added to the group.");
        handleOpenChange(false);
      },
      (error: any) => {
        toast.error(error?.message || "Unable to add member to the group.");
      },
      () => setIsSubmitting(false),
    );
  };

  return (
    <Dialog open={isDialogOpen} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Member</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-3">
          <SearchUserInput
            key={isDialogOpen ? "open" : "closed"}
            setSearchedUsers={setSearchedUsers}
            placeholder="Search users"
          />
          <div className="flex max-h-60 flex-col gap-2 overflow-y-auto">
            {availableUsers.map((user) => (
              <button
                key={user.id}
                type="button"
                aria-pressed={selectedUser?.id === user.id}
                onClick={() => setSelectedUser(user)}
                className={`flex items-center gap-3 rounded-lg border p-2 text-left ${
                  selectedUser?.id === user.id
                    ? "border-green-600 bg-green-50"
                    : "hover:bg-gray-50"
                }`}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-green-300">
                  {user.avatarUrl ? (
                    <Image
                      src={user.avatarUrl}
                      alt=""
                      height={36}
                      width={36}
                      unoptimized
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <User />
                  )}
                </span>
                <span className="min-w-0">
                  <span className="block truncate">{user.name}</span>
                  <span className="block truncate text-sm text-muted-foreground">
                    @{user.username}
                  </span>
                </span>
              </button>
            ))}
            {searchedUsers.length > 0 && availableUsers.length === 0 && (
              <p className="py-2 text-sm text-muted-foreground">
                These users are already in the group.
              </p>
            )}
          </div>
          <Button
            type="button"
            disabled={!selectedUser || isSubmitting}
            onClick={handleAddMember}
            className="p-4 shadow-sm bg-green-600 text-white hover:bg-green-700"
          >
            {isSubmitting ? "Adding..." : "Add member"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddGroupMemberDialog;
