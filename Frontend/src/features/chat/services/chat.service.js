import axios from "axios"


const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL,
    withCredentials: true
})




export const sendMessage = async ({message, chatId, mode=""})=>{
    const res = await axiosInstance.post("/api/chats/message", {message, chat: chatId, mode})
    return res.data;
}
export const getChats = async ()=>{
    const res = await axiosInstance.get("/api/chats")
    return res.data;
}
export const getMessages = async ({chatId})=>{
    const res = await axiosInstance.get(`/api/chats/${chatId}/messages`, {chatId})
    return res.data;
}
export const deleteChat = async ({chatId})=>{
    const res = await axiosInstance.delete(`/api/chats/delete/${chatId}`)
    return res.data;
}

// searching options service

export const getSearching = async ({message, mode})=>{
    const res = await axiosInstance.post(`/api/search`, {query: message, mode})
    return res.data;
}