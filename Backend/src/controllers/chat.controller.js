import { chatModel } from "../models/chat.model.js";
import { messageModel } from "../models/message.model.js";
import { generateChatTitle, generateResponse } from "../services/ai.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";


export const sendMessage = asyncHandler(async (req, res)=>{
    const {message, chat: chatId} = req.body;
    const userId = req.user._id

    let chat = null
    let chatTitle = null

    if(!chatId){
        chatTitle = await generateChatTitle(message)
        chat = await chatModel.create({
            title: chatTitle,
            user: userId
        })
    }

    const userMsg = await messageModel.create({
        content: message,
        chat: chatId || chat._id,
        role: "user"
    })

    const allMessage = await messageModel.find({
        chat: chatId || chat._id
    })

    const aiResponse = await generateResponse(allMessage)
    const aiMsg = await messageModel.create({
        content: aiResponse,
        chat: chatId || chat._id,
        role: "ai"
    })


    return res.status(201).json({
        chatTitle: chatTitle,
        chat: chat,
        userMessage: userMsg,
        aiMessage: aiMsg
    })
})


export const getChats = asyncHandler(async (req, res)=>{
    const allChats = await chatModel.find({
        user: req.user._id
    }).select("-user")

    return res.status(200).json({
        msg: "Chats Fetched Successfully",
        chats: allChats
    })
})


export const getMessages = asyncHandler(async (req, res)=>{
    const {chatId} = req.params;

    const isChatExists = await chatModel.findOne({
        _id: chatId,
        user: req.user._id
    })

    if(!isChatExists){
        return res.status(404).json({
            msg: "Chat not found"
        })
    }
    
    const allMessages = await messageModel.find({
        chat: chatId
    }).select("-chat")
    
    
    return res.status(200).json({
        msg: "Messages Fetched Successfully",
        messages: allMessages
    })
})


export const deleteChat = asyncHandler(async (req, res)=>{
    const {chatId} = req.params;

    const isChatExists = await chatModel.findOne({
        _id: chatId,
        user: req.user._id
    })

    if(!isChatExists){
        return res.status(404).json({
            msg: "Chat not found"
        })
    }
    
    await chatModel.findOneAndDelete({_id: chatId, user: req.user._id})

    await messageModel.deleteMany({
        chat: chatId
    })
    
    
    return res.status(200).json({
        msg: "All Messages Deleted Successfully",
    })
})


