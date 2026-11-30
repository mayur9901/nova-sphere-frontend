"use client";

// dependencies
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, User } from "lucide-react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { Fragment, useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

// utils
import { api } from "@/api/api";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  addMessage,
  setCurrentChatInfo,
  type ChatMessage,
} from "@/store/slices/chat.slice";
import { apiAsyncHandler } from "@/utils/helpers";
import { socket } from "@/utils/socket";
import { messageValidationSchema } from "@/utils/validations/chat.validations";

interface MessageFormData {
  content: string;
  chatId: string;
  type: "text" | "file";
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const getMessageDate = (createdAt: string) => {
  const date = new Date(createdAt);
  return Number.isNaN(date.getTime()) ? null : date;
};

const getDateKey = (date: Date | null) =>
  date
    ? `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`
    : "unknown";

const formatDateLabel = (date: Date | null, today: Date) => {
  if (!date) {
    return "Date unavailable";
  }

  if (getDateKey(date) === getDateKey(today)) {
    return "Today";
  }

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  if (getDateKey(date) === getDateKey(yesterday)) {
    return "Yesterday";
  }

  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const formatMessageTime = (date: Date | null) =>
  date
    ? date.toLocaleTimeString(undefined, {
        hour: "numeric",
        minute: "2-digit",
      })
    : "Time unavailable";

const UserChat = () => {
  const storedUser = useAppSelector((state) => state.user.user);
  const user = isRecord(storedUser) ? storedUser : {};
  const userId = user.id;
  const currentChatInfo = useAppSelector((state) => state.chat);
  const currentChatUser = currentChatInfo.currentChatUser;
  const messages = currentChatInfo.messages;

  const params = useParams();
  const chatId = typeof params.id === "string" ? params.id : "";
  const dispatch = useAppDispatch();

  const { register, handleSubmit, reset, setValue } = useForm<MessageFormData>({
    resolver: zodResolver(messageValidationSchema),
    defaultValues: {
      content: "",
      chatId,
      type: "text",
    },
  });

  useEffect(() => {
    setValue("chatId", chatId);
  }, [chatId, setValue]);

  useEffect(() => {
    if (!chatId) {
      return;
    }

    // Get chat information by chatId when page load
    const getChat = async () => {
      apiAsyncHandler(async () => {
        const res: any = await api.chat.getPrivateChatInfoByChatId({
          data: {
            chatId,
          },
        });
        const chatMessages: unknown[] = Array.isArray(res?.data?.messages)
          ? res.data.messages
          : [];

        dispatch(
          setCurrentChatInfo({
            chat: res?.data?.chat,
            recipientUser: res?.data?.recipientUser,
            messages: chatMessages,
          }),
        );
      });
    };
    getChat();

    // Add incoming message in messages
    const handleIncomingMessage = (payload: any) => {
      if (typeof payload.chatId !== "string") {
        console.error("Received invalid private-message payload");
        return;
      }

      if (payload.chatId !== chatId) {
        return;
      }

      const message: ChatMessage = payload;
      if (!message) {
        console.error("Received invalid private-message payload");
        return;
      }

      dispatch(addMessage(message));
    };

    // connect user in chat room
    const handleConnect = () => {
      socket.emit("join-chat", chatId);
    };

    const handleChatError = (payload: unknown) => {
      const message =
        isRecord(payload) && typeof payload.message === "string"
          ? payload.message
          : "Unable to join this chat.";
      toast.error(message);
    };

    const handleConnectError = (error: Error) => {
      toast.error(error.message || "Unable to connect to chat.");
    };

    // Socket events
    socket.on("connect", handleConnect);
    socket.on("chat-error", handleChatError);
    socket.on("connect_error", handleConnectError);
    socket.on("new-message", handleIncomingMessage);

    if (socket.connected) {
      handleConnect();
    } else {
      socket.connect();
    }

    return () => {
      socket.off("connect", handleConnect);
      socket.off("chat-error", handleChatError);
      socket.off("connect_error", handleConnectError);
      socket.off("new-message", handleIncomingMessage);
      socket.disconnect();
    };
  }, [chatId, dispatch]);

  // Send message
  const handleSendMessage = (data: MessageFormData) => {
    if (!chatId || currentChatInfo.currentChat.id !== chatId) {
      toast.error("Chat details are still loading. Please try again.");
      return;
    }

    apiAsyncHandler(async () => {
      const res: any = await api.chat.sendMessage({ data });
      const message = res?.data?.data;
      if (!message) {
        toast.error(
          "The server returned an invalid message. Refresh the chat.",
        );
        return;
      }

      dispatch(addMessage(message));
      reset({
        content: "",
        chatId,
        type: "text",
      });
    });
  };

  return (
    <>
      <div className="flex flex-col justify-between gap-1 border col-span-3 rounded-lg shadow-xl p-2">
        <div className="flex items-center gap-2 row-span-1 border rounded-lg shadow-sm p-2">
          {currentChatUser.avatarUrl ? (
            <Image
              src={currentChatUser.avatarUrl}
              alt="No Image"
              height={36}
              width={36}
              loading="eager"
              unoptimized
              className="rounded-full"
            />
          ) : (
            <span className="flex justify-center items-center h-9 w-9 rounded-full bg-green-300">
              <User />
            </span>
          )}
          {currentChatUser?.name ?? "Loading chat..."}
        </div>

        <div className="flex flex-col gap-1 grow basis-0 min-h-0 overflow-y-auto scrollbar-thin border rounded-lg shadow-sm p-2 my-1">
          {messages.map((msg, index) => {
            const date = getMessageDate(msg.createdAt);
            const dateKey = getDateKey(date);
            const previousDateKey =
              index > 0
                ? getDateKey(getMessageDate(messages[index - 1].createdAt))
                : null;
            const isSentByUser = msg.senderId === userId;

            return (
              <Fragment key={msg.id}>
                {dateKey !== previousDateKey && (
                  <div className="flex justify-center py-2">
                    <span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
                      {formatDateLabel(date, new Date())}
                    </span>
                  </div>
                )}
                <div
                  className={`flex max-w-75 flex-col ${isSentByUser ? "self-end items-end" : "self-start items-start"}`}
                >
                  <span className="border rounded-lg shadow-sm py-1 px-2 wrap-break-word text-wrap">
                    {msg.content}
                  </span>
                  <time
                    className="mt-0.5 px-1 text-[10px] text-muted-foreground"
                    dateTime={date?.toISOString()}
                  >
                    {formatMessageTime(date)}
                  </time>
                </div>
              </Fragment>
            );
          })}
        </div>

        <form
          onSubmit={handleSubmit(handleSendMessage)}
          className="flex items-center gap-2 border rounded-lg shadow-sm p-2"
        >
          <Input
            {...register("content")}
            id="message"
            placeholder="Message"
            className="shadow-sm focus-visible:ring-green-200"
          />

          <Button
            disabled={!chatId || currentChatInfo.currentChat.id !== chatId}
            className="p-4 shadow-sm bg-green-600 text-white hover:bg-green-700"
          >
            <Send />
          </Button>
        </form>
      </div>
    </>
  );
};

export default UserChat;
