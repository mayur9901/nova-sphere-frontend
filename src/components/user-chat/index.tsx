"use client";

// dependencies
import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, User, Users } from "lucide-react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { Fragment, useEffect, useState } from "react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { toast } from "sonner";

// utils
import { api } from "@/api/api";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  addGroupMember,
  addMessage,
  clearChat,
  deleteFile,
  deleteGroup,
  deleteMessage,
  removeGroupMember,
  setCurrentChatInfo,
  updateGroupInfo,
  updateUserStatus,
  type ChatMessage,
} from "@/store/slices/chat.slice";
import { apiAsyncHandler } from "@/utils/helpers";
import { socket } from "@/utils/socket";
import { messageValidationSchema } from "@/utils/validations/chat.validations";
import { pageRoutes } from "@/utils/constants/routes";
import SendFilesForm from "../forms/send-files";
import { FileIcon } from "@/assets/icons";
import MessageMenu from "../dropdown-menus/message-menu";
import ChatMenu from "../dropdown-menus/chat-menu";

interface MessageFormData {
  content?: string;
  chatId: string;
}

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
  const user = useAppSelector((state) => state.user.user);
  const userId = user.id;
  const currentChatInfo = useAppSelector((state) => state.chat);
  const currentChatUser = currentChatInfo.currentChatUser;
  const messages = currentChatInfo.messages;
  const [files, setFiles] = useState<File[] | []>([]);
  const [isFileDialogOpen, setIsFileDialogOpen] = useState(false);

  const myself = currentChatInfo.currentChatMembers.find(
    (user) => user.user.id === userId,
  );
  const amIAdmin = myself?.role === "admin";

  const params = useParams();
  const chatId = typeof params.id === "string" ? params.id : "";
  const dispatch = useAppDispatch();
  const router = useRouter();

  const form = useForm<MessageFormData>({
    resolver: zodResolver(messageValidationSchema),
    defaultValues: {
      content: "",
      chatId,
    },
  });
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { isSubmitting },
  } = form;

  useEffect(() => {
    setValue("chatId", chatId);
  }, [chatId, setValue]);

  // Fetch chat info on page load
  useEffect(() => {
    if (!chatId) {
      return;
    }

    // Get chat information by chatId when page load
    const getChat = async () => {
      await apiAsyncHandler(async () => {
        const res: any = await api.chat.getChatInfoByChatId({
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
            chatMembers: res?.data?.chatMembers,
          }),
        );
      });
    };

    void getChat();
  }, [chatId, dispatch]);

  // Socket events and handlers
  useEffect(() => {
    // Add incoming message in messages
    const handleIncomingMessage = (payload: any) => {
      if (typeof payload.data.chatId !== "string") {
        console.error("Received invalid private-message payload");
        return;
      }

      if (payload.data.chatId !== chatId) {
        return;
      }

      const message: ChatMessage = payload.data;
      if (!message) {
        console.error("Received invalid private-message payload");
        return;
      }

      dispatch(addMessage(message));

      if (message?.senderId === userId) {
        return;
      }

      apiAsyncHandler(async () => {
        await api.chat.addNewMessageRead({ data: { messageId: message?.id } });
      });
    };

    // connect user in chat room
    const handleConnect = () => {
      socket.emit("join-chat", chatId);
    };

    const handleChatError = (payload: any) => {
      const message =
        typeof payload.message === "string"
          ? payload.message
          : "Unable to join this chat.";
      toast.error(message);
      router.push(pageRoutes.user.home);
    };

    const handleConnectError = (error: Error) => {
      toast.error(error.message || "Unable to connect to chat.");
      router.push(pageRoutes.user.home);
    };

    // Delete message
    const handleMessageDeleted = (payload: any) => {
      if (typeof payload.messageId !== "string") {
        console.error("Recived invalid message delete request");
        return;
      }

      if (payload.chatId !== chatId) {
        return;
      }

      dispatch(deleteMessage({ messageId: payload.messageId }));
    };

    // Delete file
    const handleFileDelete = (payload: any) => {
      if (
        typeof payload.messageId !== "string" ||
        typeof payload.fileId !== "string"
      ) {
        console.error("Recived invalid file delete request");
        return;
      }

      if (payload.chatId !== chatId) {
        return;
      }

      dispatch(
        deleteFile({ messageId: payload.messageId, fileId: payload.fileId }),
      );
    };

    // User status
    const handleUserStatus = (payload: {
      userId: string;
      lastSeen: string | null;
    }) => {
      dispatch(
        updateUserStatus({
          userId: payload.userId,
          lastSeen: payload.lastSeen,
        }),
      );
    };

    // Clear chat
    const handleClearChat = () => {
      dispatch(clearChat());
    };

    // Delete group
    const handleDeleteGroup = () => {
      dispatch(deleteGroup());
      router.push(pageRoutes.user.home);
    };

    // Add group member
    const handleGroupMemberAdd = (payload: {
      id: string;
      name: string;
      username: string;
      avatarUrl: string;
      chatId: string;
      role: "admin" | "member";
      joinedAt: Date;
    }) => {
      dispatch(
        addGroupMember({
          role: payload.role,
          user: {
            id: payload.id,
            name: payload.name,
            username: payload.username,
            avatarUrl: payload.avatarUrl,
            lastSeen: null,
          },
        }),
      );
    };

    // Group member leave
    const handleMemberLeft = (payload: { memberId: string }) => {
      dispatch(removeGroupMember(payload));
    };

    // Remove group member
    const handleRemoveMember = (payload: { memberId: string }) => {
      dispatch(removeGroupMember(payload));
    };

    // Group info updated
    const handleGroupInfoUpdated = (payload: {
      groupName: string;
      groupAvatarUrl: string;
    }) => {
      dispatch(
        updateGroupInfo({
          groupName: payload.groupName,
          groupAvatarUrl: payload.groupAvatarUrl,
        }),
      );
    };

    // Left from group
    const handleLeftGroup = () => {
      dispatch(deleteGroup());
      router.push(pageRoutes.user.home);
    };

    // Socket events
    socket.on("chat-error", handleChatError);
    socket.on("connect_error", handleConnectError);
    socket.on("new-message", handleIncomingMessage);
    socket.on("message-deleted", handleMessageDeleted);
    socket.on("file-deleted", handleFileDelete);
    socket.on("user-status", handleUserStatus);
    socket.on("clear-chat", handleClearChat);
    socket.on("group-deleted", handleDeleteGroup);
    socket.on("member-joined", handleGroupMemberAdd);
    socket.on("member-left", handleMemberLeft);
    socket.on("member-removed", handleRemoveMember);
    socket.on("group-info-updated", handleGroupInfoUpdated);
    socket.on("left-group", handleLeftGroup);

    handleConnect();

    return () => {
      socket.off("chat-error", handleChatError);
      socket.off("connect_error", handleConnectError);
      socket.off("new-message", handleIncomingMessage);
      socket.off("message-deleted", handleMessageDeleted);
      socket.off("file-deleted", handleFileDelete);
      socket.off("user-status", handleUserStatus);
      socket.off("clear-chat", handleClearChat);
      socket.off("group-deleted", handleDeleteGroup);
      socket.off("member-joined", handleGroupMemberAdd);
      socket.off("member-left", handleMemberLeft);
      socket.off("member-removed", handleRemoveMember);
      socket.off("group-info-updated", handleGroupInfoUpdated);
      socket.off("left-group", handleLeftGroup);
    };
  }, [chatId, dispatch, router, userId]);

  // Send message
  const handleSendMessage: SubmitHandler<MessageFormData> = async (
    data: MessageFormData,
  ) => {
    if (!chatId || currentChatInfo.currentChat.id !== chatId) {
      toast.error("Chat details are still loading. Please try again.");
      return;
    }

    const formData = new FormData();
    formData.append("chatId", data.chatId);
    if (data.content) {
      formData.append("content", data.content);
    }

    if (files.length > 0) {
      files.forEach((file) => {
        formData.append("files", file);
      });
    }

    await apiAsyncHandler(
      async () => {
        const res: any = await api.chat.sendMessage({ data: formData });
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
        });
        setIsFileDialogOpen(false);
        setFiles([]);
      },
      (error: any) => {
        toast.error(
          error?.message || "An error occurred while sending message.",
        );
      },
    );
  };

  const handleDialogOpenChange = () => {
    setIsFileDialogOpen((prev) => !prev);
  };

  return (
    <>
      <div className="flex flex-col justify-between gap-1 border col-span-3 rounded-lg shadow-xl p-2 max-md:border-0 max-md:shadow-none">
        <div className="flex justify-between items-center border rounded-lg shadow-sm p-2">
          <div className="flex items-center gap-2">
            {currentChatInfo.currentChat.type === "group" ? (
              currentChatInfo.currentChat.groupAvatarUrl ? (
                <Image
                  src={currentChatInfo.currentChat.groupAvatarUrl}
                  alt=""
                  height={36}
                  width={36}
                  unoptimized
                  className="h-9 w-9 rounded-full object-cover"
                />
              ) : (
                <span className="flex justify-center items-center h-9 w-9 rounded-full bg-green-300">
                  <Users />
                </span>
              )
            ) : currentChatUser.avatarUrl ? (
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
            <div>
              {currentChatInfo.currentChat.type === "group"
                ? currentChatInfo.currentChat.groupName || "Group"
                : (currentChatUser?.name ?? "Name")}
              <div className="text-sm">
                {(() => {
                  const lastSeen = currentChatUser.lastSeen
                    ? new Date(currentChatUser.lastSeen)
                    : null;

                  return currentChatInfo.currentChat.type === "private"
                    ? currentChatUser.lastSeen
                      ? `${lastSeen?.getHours()}:${lastSeen?.getMinutes()} ${lastSeen?.toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" })}`
                      : "Online"
                    : `${currentChatInfo.currentChat.members} Members`;
                })()}
              </div>
            </div>
          </div>

          <ChatMenu
            chatId={chatId}
            chatType={currentChatInfo.currentChat.type}
            isAdmin={amIAdmin}
            myself={myself!}
          />
        </div>

        <div className="flex flex-col-reverse gap-1 grow basis-0 min-h-0 overflow-y-auto scrollbar-thin border rounded-lg shadow-sm p-2 my-1">
          <div className="flex flex-col gap-1">
            {messages.map((msg, index) => {
              const date = getMessageDate(msg.createdAt);
              const dateKey = getDateKey(date);
              const previousDateKey =
                index > 0
                  ? getDateKey(getMessageDate(messages[index - 1].createdAt))
                  : null;
              const isSentByUser = msg.senderId === userId;
              const senderUsername = currentChatInfo.currentChatMembers.find(
                (member) => member.user.id === msg.senderId,
              )?.user.username;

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
                    className={`flex max-w-115 flex-col max-md:max-w-95 max-sm:max-w-70 ${isSentByUser ? "self-end items-end" : "self-start items-start"}`}
                  >
                    <span className="border rounded-lg shadow-sm py-1 px-2 wrap-break-word text-wrap">
                      {currentChatInfo.currentChat.type === "group" &&
                        !isSentByUser && (
                          <div className="text-green-600">{`@${senderUsername}`}</div>
                        )}
                      {msg.messageAttachments.length > 0 && (
                        <div role="button" className="py-1 flex flex-col gap-1">
                          {msg.messageAttachments.map((file) => (
                            <MessageMenu
                              key={file.id}
                              senderId={msg.senderId}
                              userId={userId}
                              file={file}
                              text={msg.content}
                              contentType="file"
                              messageId={msg.id}
                            >
                              <div className="flex items-center gap-2 w-full border p-1 rounded-lg">
                                <FileIcon fileType={file.mimeType} />

                                <div className="flex flex-col items-baseline">
                                  <div className="max-w-70 text-wrap wrap-break-word line-clamp-2">
                                    {file.fileName}
                                  </div>
                                  <div className="text-xs text-muted-foreground">
                                    {Number(file.fileSize) > 1024 * 1024
                                      ? `${(Number(file.fileSize) / (1024 * 1024)).toFixed(2)} MB`
                                      : `${(Number(file.fileSize) / 1024).toFixed(2)} KB`}
                                  </div>
                                </div>
                              </div>
                            </MessageMenu>
                          ))}
                        </div>
                      )}

                      {msg.content && (
                        <MessageMenu
                          contentType="text"
                          senderId={msg.senderId}
                          userId={userId}
                          text={msg.content}
                          messageId={msg.id}
                        >
                          <div>{msg.content}</div>
                        </MessageMenu>
                      )}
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

            {isSubmitting && (
              <div className={`flex flex-col self-end items-end`}>
                <span className="border rounded-lg shadow-sm py-1 px-2">
                  Sending...
                </span>
              </div>
            )}
          </div>
        </div>

        <FormProvider {...form}>
          <form
            onSubmit={handleSubmit(handleSendMessage)}
            className="flex items-center gap-2 border rounded-lg shadow-sm p-2"
          >
            <SendFilesForm
              files={files}
              setFiles={setFiles}
              open={isFileDialogOpen}
              handleDialogOpenChange={handleDialogOpenChange}
              onSubmit={handleSubmit(handleSendMessage)}
              isSubmitting={isSubmitting}
            />

            {files.length === 0 ? (
              <textarea
                {...register("content")}
                id="message"
                placeholder="Message"
                className="shadow-sm py-1.5 px-2 border rounded-lg text-sm focus:border-green-200 focus:outline-none focus:ring-3 focus:ring-green-200 max-h-40 w-full field-sizing-content resize-none overflow-y-auto"
              />
            ) : (
              <textarea
                placeholder="Message"
                className="shadow-sm py-1.5 px-2 border rounded-lg text-sm focus:border-green-200 focus:outline-none focus:ring-3 focus:ring-green-200 max-h-40 w-full field-sizing-content resize-none overflow-y-auto"
              />
            )}

            <Button
              type={files.length === 0 ? "submit" : "button"}
              disabled={
                !chatId ||
                currentChatInfo.currentChat.id !== chatId ||
                isSubmitting
              }
              className="p-4 shadow-sm bg-green-600 text-white hover:bg-green-700"
            >
              <Send />
            </Button>
          </form>
        </FormProvider>
      </div>
    </>
  );
};

export default UserChat;
