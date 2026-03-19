import { useDispatch, useSelector } from "react-redux"
import { getUser, login, register,  } from "../services/auth.service"
import { setError, setLoading, setUser } from "../auth.slice"
import {toast} from "react-toastify"


export const useAuth = ()=>{
    const dispatch = useDispatch()

    const handleRegister = async (userDetails)=>{
        try {
            const res = await register(userDetails)
            dispatch(setUser(res.user));
            toast.success("Account Created Successfully.")
        } catch (error) {
            console.log(error)
            toast.error(error.response?.data?.msg || "Registration Failed")
            dispatch(setError(error.response?.data?.msg || "Registration Failed"))
        }finally{
            dispatch(setLoading(false))
        }
    }
    
    const handleLogin = async (userDetails)=>{
        try {
            const res = await login(userDetails)
            dispatch(setUser(res.user));
            toast.success("Logged In Successfully.")
        } catch (error) {
            toast.error(error.response?.data?.msg || "Invalid Credentials")
            dispatch(setError(error.response?.data?.msg || "Login Failed"))
        }finally{
            dispatch(setLoading(false))
        }
    }
    
    
    const handleGetMe = async ()=>{
        try {
            const res = await getUser()
            dispatch(setUser(res.user));
        } catch (error) {
            // toast.error(error.response?.data?.msg || "Something went wrong")
            dispatch(setError(error.response?.data?.msg || "Something went wrong"))
        }finally{
            dispatch(setLoading(false))
        }

    }



    return {handleRegister, handleLogin, handleGetMe}
}