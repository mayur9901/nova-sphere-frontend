import { createSlice } from "@reduxjs/toolkit";

export interface MessageAttachments {
  id: string;
  createdAt: Date;
  fileUrl: string;
  publicId: string;
  fileName: string;
  mimeType: string;
  resourceType: string;
  fileSize: string;
}

export interface ChatMessage {
  id: string;
  type: "text" | "file";
  createdAt: string;
  senderId: string;
  content: string;
  messageAttachments: MessageAttachments[];
}

export interface ChatMembers {
  role?: "member" | "admin";
  user: {
    id: string;
    name: string;
    username: string;
    avatarUrl: string | null;
    lastSeen: Date | null;
  };
}

const initialState: {
  currentChat: {
    id: string;
    createdAt: Date | null;
    type: "private" | "group";
    groupName: string | null;
    groupAvatarUrl: string | null;
    members: number;
    createdBy: string | null;
    updatedAt: Date | null;
  };
  currentChatUser: {
    id: string;
    name: string;
    username: string;
    avatarUrl: string | null;
    lastSeen: Date | null;
  };
  messages: ChatMessage[];
  currentChatMembers: ChatMembers[];
} = {
  currentChat: {
    id: "",
    createdAt: null,
    createdBy: null,
    type: "private",
    groupAvatarUrl: null,
    groupName: null,
    members: 0,
    updatedAt: null,
  },
  currentChatUser: {
    id: "",
    name: "",
    username: "",
    avatarUrl: "",
    lastSeen: null,
  },
  messages: [],
  currentChatMembers: [],
};

export const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    setCurrentChatInfo: (state, action) => {
      state.currentChat = action.payload?.chat ?? initialState.currentChat;
      state.currentChatUser =
        action.payload?.recipientUser ?? initialState.currentChatUser;
      state.messages = Array.isArray(action.payload?.messages)
        ? action.payload.messages
        : [];
      state.currentChatMembers = action.payload.chatMembers;
    },
    addMessage: (state, action: { payload: ChatMessage }) => {
      if (!state.messages.some((message) => message.id === action.payload.id)) {
        state.messages.push(action.payload);
      }
    },
    deleteMessage: (state, action) => {
      state.messages = state.messages.filter(
        (message) => message.id !== action.payload.messageId,
      );
    },
    deleteFile: (state, action) => {
      state.messages = state.messages.map((message) => {
        if (message.id === action.payload.messageId) {
          message.messageAttachments = message.messageAttachments.filter(
            (attachment) => attachment.id !== action.payload.fileId,
          );
        }
        return message;
      });
    },
    updateUserStatus: (state, action) => {
      if (state.currentChatUser.id === action.payload.userId) {
        state.currentChatUser.lastSeen = action.payload.lastSeen;
      }
    },
    clearChat: (state) => {
      state.messages = initialState.messages;
    },
    deleteGroup: (state) => {
      state.currentChat = initialState.currentChat;
      state.currentChatMembers = initialState.currentChatMembers;
      state.currentChatUser = initialState.currentChatUser;
      state.messages = initialState.messages;
    },
    changeMemberRole: (state, action) => {
      state.currentChatMembers.forEach((member) => {
        if (member.user.id === action.payload.memberId) {
          member.role = action.payload.role;
        }
      });
    },
    addGroupMember: (state, action: { payload: ChatMembers }) => {
      if (
        !state.currentChatMembers.some(
          (member) => member.user.id === action.payload.user.id,
        )
      ) {
        state.currentChatMembers.push(action.payload);
        state.currentChat.members += 1;
      }
    },
    removeGroupMember: (state, action) => {
      state.currentChatMembers = state.currentChatMembers.filter(
        (member) => member.user.id !== action.payload.memberId,
      );
      state.currentChat.members = state.currentChatMembers.length;
    },
    updateGroupInfo: (
      state,
      action: {
        payload: { groupName: string; groupAvatarUrl: string | null };
      },
    ) => {
      state.currentChat.groupName = action.payload.groupName;
      state.currentChat.groupAvatarUrl = action.payload.groupAvatarUrl;
    },
  },
});

export const {
  addMessage,
  setCurrentChatInfo,
  deleteMessage,
  deleteFile,
  updateUserStatus,
  clearChat,
  deleteGroup,
  changeMemberRole,
  addGroupMember,
  removeGroupMember,
  updateGroupInfo,
} = chatSlice.actions;
export default chatSlice.reducer;
