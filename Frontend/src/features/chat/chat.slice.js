import { createSlice, current } from "@reduxjs/toolkit";

const initialState = {
  chats: {},
  currentChatId: null,
  loading: false,
  error: null,
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    createNewChat: (state, action) => {
      const { title, chatId } = action.payload;
      state.chats[chatId] = {
        _id: chatId,
        title,
        messages: [],
        lastUpdated: new Date().toISOString(),
      };
    },

    addMessages: (state, action) => {
      const { chatId, messages } = action.payload;
      state.chats[chatId].messages.push(...messages);
    },

    addNewMessage: (state, action) => {
      const { chatId, message } = action.payload;
      state.chats[chatId]?.messages.push(message);
    },
    updateMessage: (state, action) => {
      const { chatId, append, content, done } = action.payload;
      const chat = state.chats[chatId];
      if (!chat) return;

      // Find the last AI message that is still thinking
      const lastIndex = chat.messages
        .map((m, i) => ({ m, i }))
        .reverse()
        .find(({ m }) => m.role === "ai" && m.isThinking)?.i;

      if (lastIndex === undefined) return;

      // Build a new messages array with updated message
      const updatedMessages = chat.messages.map((m, idx) => {
        if (idx !== lastIndex) return m;
        return {
          ...m,
          content: append ? (m.content || "") + content : m.content,
          isThinking: done ? false : m.isThinking,
        };
      });

      // Replace the chat with a new object
      state.chats = {
        ...state.chats,
        [chatId]: {
          ...chat,
          messages: updatedMessages,
        },
      };
    },
    updateChatIdAndTitle: (state, action) => {
      const { oldChatId, newChatId, title } = action.payload;
      if (state.chats[oldChatId]) {
        // Copy messages to new chat
        state.chats[newChatId] = {
          _id: newChatId,
          title,
          messages: state.chats[oldChatId].messages,
          lastUpdated: new Date().toISOString(),
        };
        // Remove old temp chat
        delete state.chats[oldChatId];
        // Update currentChatId if it was pointing to old chat
        if (state.currentChatId === oldChatId) {
          state.currentChatId = newChatId;
        }
      }
    },
    setChats: (state, action) => {
      state.chats = action.payload;
    },
    setCurrentChatId: (state, action) => {
      state.currentChatId = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const {
  setChats,
  setCurrentChatId,
  setLoading,
  setError,
  createNewChat,
  addNewMessage,
  addMessages,
  updateMessage,
  updateChatIdAndTitle,
} = chatSlice.actions;

export default chatSlice.reducer;
