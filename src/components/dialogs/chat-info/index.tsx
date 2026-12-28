"use client";

import GroupMemberMenu from "@/components/dropdown-menus/group-member-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAppSelector } from "@/store/hooks";
import { ChatMembers } from "@/store/slices/chat.slice";
import { User, Users } from "lucide-react";
import Image from "next/image";

const formatLastSeen = (lastSeen: Date | null) => {
  if (!lastSeen) {
    return "Online";
  }

  const date = new Date(lastSeen);
  return Number.isNaN(date.getTime())
    ? "Last seen unavailable"
    : `Last seen ${date.toLocaleString()}`;
};

const ChatInfoDialog = ({
  isDialogOpen,
  setDialogOpen,
  isAdmin,
  myself,
}: {
  isDialogOpen: boolean;
  setDialogOpen: (open: boolean) => void;
  isAdmin: boolean;
  myself: ChatMembers;
}) => {
  const currentChatInfo = useAppSelector((state) => state.chat);
  const isGroupChat = currentChatInfo.currentChat.type === "group";
  const groupMembers = currentChatInfo.currentChatMembers ?? [];
  const receiver = currentChatInfo.currentChatUser;

  return (
    <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {isGroupChat ? "Group Members" : "Receiver Information"}
          </DialogTitle>
        </DialogHeader>
        {isGroupChat ? (
          <>
            <div className="flex flex-col items-center gap-2 border-b pb-4">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-green-300">
                {currentChatInfo.currentChat.groupAvatarUrl ? (
                  <Image
                    src={currentChatInfo.currentChat.groupAvatarUrl}
                    alt=""
                    height={64}
                    width={64}
                    unoptimized
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Users />
                )}
              </span>
              <p className="max-w-full truncate text-center font-medium">
                {currentChatInfo.currentChat.groupName ||
                  "Group name unavailable"}
              </p>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {groupMembers.length > 0 ? (
                groupMembers.map(({ user, role }) => (
                  <div key={user.id} className="border-b py-3 last:border-b-0">
                    <GroupMemberMenu
                      memberRole={role!}
                      memberId={user.id}
                      chatId={currentChatInfo.currentChat.id}
                      isAdmin={isAdmin}
                      myself={myself}
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-green-300">
                        {user.avatarUrl ? (
                          <Image
                            src={user.avatarUrl}
                            alt=""
                            height={40}
                            width={40}
                            unoptimized
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <User />
                        )}
                      </span>
                      <div className="min-w-0 flex flex-col items-baseline">
                        <p className="truncate font-medium">
                          {user.name || "Name unavailable"}
                        </p>
                        <p className="truncate text-muted-foreground">
                          {user.username
                            ? `@${user.username}`
                            : "Username unavailable"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {role === "admin" ? "Admin" : "Member"} ·{" "}
                          {formatLastSeen(user.lastSeen)}
                        </p>
                      </div>
                    </GroupMemberMenu>
                  </div>
                ))
              ) : (
                <p className="py-3 text-sm text-muted-foreground">
                  No group members found.
                </p>
              )}
            </div>
          </>
        ) : receiver.id ? (
          <div className="flex items-center gap-3">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-green-300">
              {receiver.avatarUrl ? (
                <Image
                  src={receiver.avatarUrl}
                  alt=""
                  height={56}
                  width={56}
                  unoptimized
                  className="h-full w-full object-cover"
                />
              ) : (
                <User />
              )}
            </span>
            <div className="min-w-0">
              <p className="truncate font-medium">
                {receiver.name || "Name unavailable"}
              </p>
              <p className="truncate text-muted-foreground">
                {receiver.username
                  ? `@${receiver.username}`
                  : "Username unavailable"}
              </p>
              <p className="text-xs text-muted-foreground">
                {formatLastSeen(receiver.lastSeen)}
              </p>
            </div>
          </div>
        ) : (
          <p className="py-3 text-sm text-muted-foreground">
            Receiver information is unavailable.
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ChatInfoDialog;
