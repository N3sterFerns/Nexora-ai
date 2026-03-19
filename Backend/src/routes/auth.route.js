import express from "express"
import { getMe, login, logout, register, reVerifyEmail, verifyEmail } from "../controllers/auth.controller.js";
import { registerValidatior } from "../validators/register.validator.js";
import { loginValidator } from "../validators/login.validator.js";
import { authVerify } from "../middlewares/auth.middleware.js";

const authRouter = express.Router();

authRouter.post('/register', registerValidatior,register);
authRouter.post('/login', loginValidator,login);
authRouter.get('/me',authVerify, getMe);
authRouter.get('/logout',authVerify, logout);
authRouter.get('/verify-email',verifyEmail);
authRouter.get('/reverify-email',authVerify, reVerifyEmail);


export default authRouter