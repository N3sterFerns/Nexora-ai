import { configureStore } from '@reduxjs/toolkit'
import authSlice from "../src/features/auth/auth.slice"
import chatSlice from "../src/features/chat/chat.slice"

const store = configureStore({
    reducer: {
        auth: authSlice,
        chat: chatSlice
    }
})

export default store;