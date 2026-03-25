import { chatModel } from "../models/chat.model.js";
import { messageModel } from "../models/message.model.js";
import {
  generateChatTitle,
  generateResponse,
  runWebSearch,
} from "../services/ai.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { getIO } from "../sockets/server.socket.js";

export const sendMessage = asyncHandler(async (req, res) => {
  const { message, chat: chatId, mode = "", socketId } = req.body;
  const userId = req.user._id;
  const io = getIO();

  let chat = null;
  let chatTitle = null;

  // 1️⃣ Create chat if first message
  if (!chatId || chatId === "null") {
    chatTitle = mode === "web" ? "Web Chat" : await generateChatTitle(message);
    chat = await chatModel.create({ title: chatTitle, user: userId });
  }

  // 2️⃣ Create user message
  const userMsg = await messageModel.create({
    content: message,
    chat: chatId || chat._id,
    role: "user",
  });

  // 3️⃣ Generate AI response depending on mode
  let aiContent = "";
  if (mode === "web") {
    aiContent = await runWebSearch(message);
  } else {
    const allMessages = await messageModel.find({ chat: chatId || chat._id });

    const stream = await generateResponse(allMessages);

    for await (const chunk of stream) {
      console.log("chunk", chunk);
      aiContent += chunk;

      // io.to(userId).emit("ai_chunk", {
      //     chatId: chatId || chat._id,
      //     content: chunk
      // })
      io.to(userId).emit("ai_chunk", {
        chatId: chatId || chat._id,
        content: chunk,
      });
    }
    io.to(userId).emit("ai_done", {
      chatId: chatId || chat._id,
    });
  }

  // 4️⃣ Store AI message
  const aiMsg = await messageModel.create({
    content: aiContent,
    chat: chatId || chat._id,
    role: "ai",
  });

  // 5️⃣ Return full response
  return res.status(201).json({
    chatTitle,
    chat: chat || { _id: chatId },
    userMessage: userMsg,
    aiMessage: aiMsg,
  });
});

export const getChats = asyncHandler(async (req, res) => {
  const allChats = await chatModel
    .find({
      user: req.user._id,
    })
    .select("-user");

  return res.status(200).json({
    msg: "Chats Fetched Successfully",
    chats: allChats,
  });
});

export const getMessages = asyncHandler(async (req, res) => {
  const { chatId } = req.params;

  const isChatExists = await chatModel.findOne({
    _id: chatId,
    user: req.user._id,
  });

  if (!isChatExists) {
    return res.status(404).json({
      msg: "Chat not found",
    });
  }

  const allMessages = await messageModel
    .find({
      chat: chatId,
    })
    .select("-chat");

  return res.status(200).json({
    msg: "Messages Fetched Successfully",
    messages: allMessages,
  });
});

export const deleteChat = asyncHandler(async (req, res) => {
  const { chatId } = req.params;

  const isChatExists = await chatModel.findOne({
    _id: chatId,
    user: req.user._id,
  });

  if (!isChatExists) {
    return res.status(404).json({
      msg: "Chat not found",
    });
  }

  await chatModel.findOneAndDelete({ _id: chatId, user: req.user._id });

  await messageModel.deleteMany({
    chat: chatId,
  });

  return res.status(200).json({
    msg: "All Messages Deleted Successfully",
  });
});
