import axios from "axios"


const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL,
    withCredentials: true
})




export const register = async (data)=>{
    const res = await axiosInstance.post("/api/auth/register", data)
    return res.data;
}

export const login = async (data)=>{
    const res = await axiosInstance.post("/api/auth/login", data)
    return res.data;
}

export const getUser = async ()=>{
    const res = await axiosInstance.get("/api/auth/me")
    return res.data;
}
