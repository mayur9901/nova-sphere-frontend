import { createSlice } from "@reduxjs/toolkit";

export interface ChatMessage {
  id: string;
  type: "text" | "file";
  createdAt: string;
  senderId: string;
  content: string;
}

const initialState: {
  currentChat: {
    id: string;
    createdAt: Date | null;
    type: "private" | "group";
    groupName: string | null;
    groupAvatarUrl: string | null;
    createdBy: string | null;
    updatedAt: Date | null;
  };
  currentChatUser: {
    id: string;
    name: string;
    username: string;
    avatarUrl: string | null;
  };
  messages: ChatMessage[];
} = {
  currentChat: {
    id: "",
    createdAt: null,
    createdBy: null,
    type: "private",
    groupAvatarUrl: null,
    groupName: null,
    updatedAt: null,
  },
  currentChatUser: {
    id: "",
    name: "",
    username: "",
    avatarUrl: "",
  },
  messages: [],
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
    },
    addMessage: (state, action: { payload: ChatMessage }) => {
      if (!state.messages.some((message) => message.id === action.payload.id)) {
        state.messages.push(action.payload);
      }
    },
  },
});

export const { addMessage, setCurrentChatInfo } = chatSlice.actions;
export default chatSlice.reducer;
