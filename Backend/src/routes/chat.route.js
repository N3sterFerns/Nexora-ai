import express from "express"
import { authVerify } from "../middlewares/auth.middleware.js";
import { deleteChat, getChats, getMessages, sendMessage } from "../controllers/chat.controller.js";

const chatRouter = express.Router();

chatRouter.post('/message', authVerify,sendMessage);
chatRouter.get('/', authVerify,getChats);
chatRouter.get('/:chatId/messages', authVerify,getMessages);
chatRouter.delete('/delete/:chatId', authVerify,deleteChat);


export default chatRouter