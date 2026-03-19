import { createSlice, current } from "@reduxjs/toolkit";


const initialState  = {
    chats: {},
    currentChatId: null,
    loading: false,
    error: null
}


const chatSlice = createSlice({
    name: "chat",
    initialState,
    reducers: {
        createNewChat: (state, action)=>{
            const {title, chatId} = action.payload;
            state.chats[chatId] = {
                _id: chatId,
                title,
                messages: [],
                lastUpdated: new Date().toISOString()
            }
        },


        addMessages: (state, action)=>{
            const {chatId, messages} = action.payload;
            console.log("chat",chatId)
            state.chats[chatId].messages.push(...messages)
        },


        addNewMessage: (state, action)=>{
            const {chatId, message} = action.payload;
            state.chats[chatId].messages.push(message)
        },
        setChats: (state, action)=>{
            state.chats = action.payload
        },
        setCurrentChatId: (state, action)=>{
            state.currentChatId = action.payload
        },
        setLoading: (state, action)=>{
            state.loading = action.payload
        },
        setError: (state, action)=>{
            state.error = action.payload
        },
    }
})


export const {setChats, setCurrentChatId, setLoading, setError, createNewChat, addNewMessage, addMessages} = chatSlice.actions;

export default chatSlice.reducer