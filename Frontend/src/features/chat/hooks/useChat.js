import { initilizeSocketConnection } from "../services/chat.socket";
import {
  sendMessage,
  getChats,
  getMessages,
  deleteChat,
  getSearching,
} from "../services/chat.service";
import {
  setChats,
  setLoading,
  setError,
  setCurrentChatId,
  createNewChat,
  addNewMessage,
  addMessages,
  updateMessage,
  updateChatIdAndTitle,
} from "../chat.slice";
import { useDispatch } from "react-redux";
import { useEffect } from "react";

export const useChat = () => {
  const dispatch = useDispatch();

  // const handleSendMessage = async ({ message, chatId, mode="", socketId }) => {
  //   try {

  //     console.log("handleSendMessage", socketId)

  //     let currentChat = chatId;
  //     let isNewChat = !currentChat;

  //     // 1️⃣ Temp chat
  //     if (isNewChat) {
  //       currentChat = `temp-${Date.now()}`;
  //       dispatch(createNewChat({ title: mode === "web" ? "Web Chat" : "New Chat", chatId: currentChat }));
  //       dispatch(setCurrentChatId(currentChat));
  //     }

  //     const userMessageId = `user-${Date.now()}`;
  //     const aiMessageId = `ai-${Date.now()}`;

  //     // 2️⃣ Temp messages
  //     const userMsg = { _id: userMessageId, role: "user", content: message };
  //     const thinkingMsg = {
  //       _id: aiMessageId,
  //       role: "ai",
  //       // content: mode === "web" ? "Searching the web..." : "Processing your message...",
  //       content: "",
  //       isThinking: true,
  //     };

  //     dispatch(addNewMessage({ chatId: currentChat, message: userMsg }));
  //     dispatch(addNewMessage({ chatId: currentChat, message: thinkingMsg }));

  //     // 3️⃣ Call backend
  //     const response = await sendMessage({ message, chat: chatId || null, mode, socketId });

  //     // 4️⃣ Replace thinking message
  //     // dispatch(updateMessage({
  //     //   chatId: currentChat,
  //     //   messageId: aiMessageId,
  //     //   message: { _id: response.aiMessage._id, role: "ai", content: response.aiMessage.content, isThinking: false }
  //     // }));

  //     // 5️⃣ Update temp chat with actual chatId if new
  //     if (isNewChat && response.chat._id !== currentChat) {
  //       dispatch(updateChatIdAndTitle({
  //         oldChatId: currentChat,
  //         newChatId: response.chat._id,
  //         title: response.chatTitle || (mode === "web" ? "Web Chat" : "Chat")
  //       }));
  //     }

  //   } catch (err) {
  //     console.error(err);
  //     dispatch(setError(err.message));
  //   }
  // };

  const handleSendMessage = async ({
    message,
    chatId,
    mode = "",
    socketId,
  }) => {
    try {
      console.log("handleSendMessage", socketId);

      let currentChat = chatId;
      let isNewChat = !currentChat;

      // 🟢 1. Create TEMP chat
      if (isNewChat) {
        currentChat = `temp-${Date.now()}`;

        dispatch(
          createNewChat({
            title: mode === "web" ? "Web Chat" : "New Chat",
            chatId: currentChat,
          }),
        );

        dispatch(setCurrentChatId(currentChat));
      }

      const userMessageId = `user-${Date.now()}`;
      const aiMessageId = `ai-${Date.now()}`;

      // 🟢 2. Add messages instantly
      dispatch(
        addNewMessage({
          chatId: currentChat,
          message: {
            _id: userMessageId,
            role: "user",
            content: message,
          },
        }),
      );

      dispatch(
        addNewMessage({
          chatId: currentChat,
          message: {
            _id: aiMessageId,
            role: "ai",
            content: "",
            isThinking: true,
          },
        }),
      );

      // 🔥 3. FIX: send correct param
      const response = await sendMessage({
        message,
        chatId: chatId || null, // ✅ FIXED
        mode,
        socketId,
      });

      const realChatId = response.chat._id;

      // 🟢 4. Replace temp chat with real chat
      if (isNewChat && realChatId !== currentChat) {
        dispatch(
          updateChatIdAndTitle({
            oldChatId: currentChat,
            newChatId: realChatId,
            title: response.chatTitle || (mode === "web" ? "Web Chat" : "Chat"),
          }),
        );
      }

      dispatch(setCurrentChatId(realChatId));
    } catch (err) {
      console.error(err);
      dispatch(setError(err.message));
    }
  };

  const handleGetChats = async () => {
    try {
      dispatch(setLoading(true));
      const { chats } = await getChats();
      dispatch(
        setChats(
          chats.reduce((acc, chat) => {
            acc[chat._id] = {
              _id: chat._id,
              title: chat.title,
              messages: [],
              lastUpdated: chat.lastUpdated,
            };
            return acc;
          }, {}),
        ),
      );
    } catch (error) {
      console.error("Error fetching chats:", error);
      dispatch(setError(error.message));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleOpenChat = async (chatId, chats) => {
    if (chats[chatId]?.messages.length === 0) {
      const { messages } = await getMessages({ chatId });
      dispatch(addMessages({ chatId, messages }));
    }
    dispatch(setCurrentChatId(chatId));
  };

  return {
    initilizeSocketConnection,
    handleSendMessage,
    handleGetChats,
    handleOpenChat,
  };
};
