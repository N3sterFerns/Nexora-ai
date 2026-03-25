import { io } from "socket.io-client"

let socket;

export const initilizeSocketConnection = (userId) => {
    if(!socket){
        socket = io(import.meta.env.VITE_BACKEND_URL, {
            withCredentials: true,
            auth: {
                userId: userId
            }
        });
    }

    return socket
}