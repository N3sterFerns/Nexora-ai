import express from "express"
import { login, register, verifyEmail } from "../controllers/auth.controller.js";
import { registerValidatior } from "../validators/register.validator.js";
import { loginValidator } from "../validators/login.validator.js";

const authRouter = express.Router();

authRouter.post('/register', registerValidatior,register);
authRouter.post('/login', loginValidator,login);
authRouter.get('/verify-email',verifyEmail);


export default authRouter