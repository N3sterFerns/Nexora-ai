import { initilizeSocketConnection } from "../services/chat.socket"
import { sendMessage, getChats, getMessages, deleteChat } from "../services/chat.service"
import { setChats, setLoading, setError, setCurrentChatId, createNewChat, addNewMessage, addMessages } from "../chat.slice"
import {useDispatch} from "react-redux"

export const useChat = ()=>{

    const dispatch = useDispatch()


    const handleSendMessage = async ({message, chatId})=>{
        try {
            setLoading(true)
            const {chatTitle,userMessage, chat, aiMessage} = await sendMessage({message, chatId});
            dispatch(createNewChat({title: chatTitle, chatId: chat._id}))
            dispatch(addNewMessage({chatId: chat._id, message: userMessage}))
            dispatch(addNewMessage({chatId: chat._id, message: aiMessage}))

            dispatch(setCurrentChatId(chat._id))
        } catch (error) {
            
        }finally{
            setLoading(false)
        }
    }

    const handleGetChats = async ()=>{
        try {
            setLoading(true)
            const {chats} = await getChats();
            dispatch(setChats(chats.reduce((acc, chat)=>{
                acc[chat._id] = {
                    _id: chat._id,
                    title: chat.title,
                    messages: [],
                    lastUpdated: chat.lastUpdated
                }
                return acc
            }, {})))
        } catch (error) {
            
        }finally{
            setLoading(false)
        }
    }


    const handleOpenChat = async (chatId) =>{
        const {messages} = await getMessages({chatId})
        dispatch(addMessages({chatId, messages}))
        dispatch(setCurrentChatId(chatId))
    }




    return {initilizeSocketConnection, handleSendMessage, handleGetChats, handleOpenChat}
}

