"use client";

// dependencies
import { useEffect, useState } from "react";
import Image from "next/image";
import { User } from "lucide-react";
import { useParams, useRouter } from "next/navigation";

// utils
import { apiAsyncHandler } from "@/utils/helpers";
import { api } from "@/api/api";
import { pageRoutes } from "@/utils/constants/routes";
import { socket } from "@/utils/socket";

// Custom components
import SearchUserInput from "../inputs/search-user";

interface FetchedUserData {
  id: string;
  name: string;
  username: string;
  avatarUrl: string | null;
}

const ChatList = () => {
  const [searchedUsers, setSearchedUsers] = useState([]);
  const [chats, setChats] = useState<any[]>([]);
  const router = useRouter();

  const params = useParams();
  const chatId = typeof params.id === "string" ? params.id : "";
  const chatIdsKey = chats.map((chat: any) => chat.id).join(",");

  useEffect(() => {
    const fetchChats = async () => {
      await apiAsyncHandler(async () => {
        const res: any = await api.chat.getChats({});
        setChats(res?.data?.chats);
      });
    };

    void fetchChats();
  }, []);

  useEffect(() => {
    if (!chatIdsKey) {
      return;
    }

    const chatIds = chatIdsKey.split(",");
    const joinChats = () => {
      chatIds.forEach((id) => socket.emit("join-chat", id));
    };

    if (socket.connected) {
      joinChats();
    }
    socket.on("connect", joinChats);

    return () => {
      socket.off("connect", joinChats);
      chatIds.forEach((id) => socket.emit("leave-chat", id));
    };
  }, [chatIdsKey]);

  useEffect(() => {
    const handleReadedMessage = (payload: any) => {
      setChats((currentChats: any[]) =>
        currentChats.map((chat: any) =>
          chat?.id === payload?.chatId
            ? { ...chat, unreadMessagesCount: 0 }
            : chat,
        ),
      );
    };

    const handleIncomingMessage = (payload: any) => {
      const message = payload?.data;
      const sender = payload?.senderInfo?.user;

      if (typeof message?.chatId !== "string") {
        console.error("Received invalid message payload");
        return;
      }

      setChats((currentChats) => {
        const chatExists = currentChats.some(
          (chat) => chat.id === message.chatId,
        );

        if (!chatExists) {
          if (!sender) {
            console.error("Message payload is missing chat-list user details");
            return currentChats;
          }

          return [
            {
              ...sender,
              id: message.chatId,
              unreadMessagesCount: message.chatId === chatId ? 0 : 1,
            },
            ...currentChats,
          ];
        }

        return currentChats.map((chat) =>
          chat.id === message.chatId
            ? {
                ...chat,
                unreadMessagesCount:
                  chat.id !== chatId
                    ? (chat.unreadMessagesCount ?? 0) + 1
                    : (chat.unreadMessagesCount ?? 0),
              }
            : chat,
        );
      });
    };

    const handleDeleteGroup = (payload: { chatId: string }) => {
      setChats((currentChats: any[]) =>
        currentChats.filter((chat) => chat.id !== payload.chatId),
      );
    };

    const handleCreateGroup = (payload: {
      chatId: string;
      name: string;
      avatarUrl: string | null;
    }) => {
      setChats((currentChats) => {
        if (currentChats.some((chat) => chat.id === payload.chatId)) {
          return currentChats;
        }

        return [
          {
            id: payload.chatId,
            name: payload.name,
            avatarUrl: payload.avatarUrl,
          },
          ...currentChats,
        ];
      });
    };

    const handleJoinGroup = (payload: {
      chatId: string;
      name: string;
      avatarUrl: string | null;
    }) => {
      setChats((currentChats) => {
        if (currentChats.some((chat) => chat.id === payload.chatId)) {
          return currentChats;
        }

        return [
          {
            id: payload.chatId,
            name: payload.name,
            avatarUrl: payload.avatarUrl,
          },
          ...currentChats,
        ];
      });
    };

    const handleLeftGroup = (payload: { chatId: string }) => {
      setChats((currentChats: any[]) =>
        currentChats.filter((chat) => chat.id !== payload.chatId),
      );
    };

    socket.on("message-read", handleReadedMessage);
    socket.on("new-message", handleIncomingMessage);
    socket.on("group-deleted", handleDeleteGroup);
    socket.on("group-created", handleCreateGroup);
    socket.on("you-joined-group", handleJoinGroup);
    socket.on("left-group", handleLeftGroup);

    return () => {
      socket.off("message-read", handleReadedMessage);
      socket.off("new-message", handleIncomingMessage);
      socket.off("group-deleted", handleDeleteGroup);
      socket.off("group-created", handleCreateGroup);
      socket.off("you-joined-group", handleJoinGroup);
      socket.off("left-group", handleLeftGroup);
    };
  }, [chatId]);

  const handleSelectChat = async (user: FetchedUserData) => {
    apiAsyncHandler(async () => {
      const res: any = await api.chat.getPrivateChatInfo({
        data: { recipientId: user.id },
      });
      router.push(pageRoutes.user.chat(res?.data?.chat?.id));
    });
  };

  const handleSelectExistingChat = (chatId: string) => {
    router.push(pageRoutes.user.chat(chatId));
  };

  return (
    <>
      <div
        className={`relative border col-span-1 rounded-lg shadow-xl p-2 overflow-y-auto scrollbar-none max-md:border-0 max-md:shadow-none ${chatId ? "max-md:hidden" : ""}`}
      >
        <SearchUserInput setSearchedUsers={setSearchedUsers} />

        <div className="flex flex-col gap-1 mt-2">
          {searchedUsers.length > 0 &&
            searchedUsers.map((user: FetchedUserData) => (
              <div
                key={user?.id}
                onClick={() => handleSelectChat(user)}
                className="flex gap-2 items-center border rounded-lg p-1 hover:cursor-pointer"
              >
                <span className="border h-9 w-9 rounded-full">
                  {user?.avatarUrl ? (
                    <Image
                      src={user.avatarUrl}
                      alt="No Image"
                      height={36}
                      width={36}
                      loading="eager"
                      unoptimized
                      className="rounded-full"
                    />
                  ) : (
                    <span className="flex justify-center items-center h-full w-full rounded-full bg-green-300">
                      <User />
                    </span>
                  )}
                </span>
                <span className="flex flex-col">
                  <span>{user?.name}</span>
                  <span className="text-sm">@{user?.username}</span>
                </span>
              </div>
            ))}

          {searchedUsers.length === 0 &&
            chats.map((user: any) => (
              <div
                key={user?.id}
                onClick={() => handleSelectExistingChat(user?.id)}
                className="relative flex gap-2 items-center border rounded-lg p-1 hover:cursor-pointer"
              >
                <span className="border h-9 w-9 rounded-full">
                  {user?.avatarUrl ? (
                    <Image
                      src={user.avatarUrl}
                      alt="No Image"
                      height={36}
                      width={36}
                      loading="eager"
                      unoptimized
                      className="rounded-full"
                    />
                  ) : (
                    <span className="flex justify-center items-center h-full w-full rounded-full bg-green-300">
                      <User />
                    </span>
                  )}
                </span>
                <span className="flex flex-col">
                  <span>{user?.name}</span>
                  {user?.username && (
                    <span className="text-sm">@{user?.username}</span>
                  )}
                  {!!user?.unreadMessagesCount && (
                    <span className="absolute py-0.5 px-1.5 rounded-full bg-green-600 text-white right-0 m-1 text-xs">
                      {user.unreadMessagesCount}
                    </span>
                  )}
                </span>
              </div>
            ))}
        </div>
      </div>
    </>
  );
};

export default ChatList;
