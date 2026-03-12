import { validationResult } from "express-validator";
import { asyncHandler } from "../utils/asyncHandler.js";
import { userModel } from "../models/user.model.js";
import jwt from "jsonwebtoken"
import { getVerifiedMailTemplate } from "../utils/verifiedMail.js";
import { sendMails } from "../utils/sendMail.js";


export const register = asyncHandler(async (req, res) => {

    try {
        const { username, email, password } = req.body;

        const user = await userModel.findOne({
            $or: [
                { username: username },
                { email: email }
            ]
        })

        if (user) {
            return res.status(400).json({
                msg: "Username or email already exists.",
                success: false
            })
        }

        const userCreated = await userModel.create({
            username: username,
            email: email,
            password: password
        })

        const emailVerificationToken = jwt.sign({
            email: userCreated.email
        }, process.env.JWT_SECRET)

        const token = jwt.sign({
            _id: userCreated._id,
            email: userCreated.email
        }, process.env.JWT_SECRET)

        await sendMails(userCreated.email, userCreated.username, emailVerificationToken)

        const options = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        };

        const userObj = userCreated.toObject();
        delete userObj.password;

        res.cookie("token", token, options)

        return res.status(201).json({
            success: true,
            user: userObj,
            msg: "User Created Successfully",
            token
        })


    } catch (error) {
        console.log(error)
    }
})



export const login = asyncHandler(async (req, res) => {
    try {
        const { emailOrUsername, password } = req.body;

        const user = await userModel.findOne({
            $or: [
                { username: emailOrUsername },
                { email: emailOrUsername },
            ]
        }).select("+password")

        if (!user) {
            return res.status(400).json({
                msg: "Account doesn't exists"
            })
        }

        const isPasswordCorrect = await user.comparePassword(password)

        if (!isPasswordCorrect) {
            return res.status(400).json({
                msg: "Invalid Password"
            })
        }

        const userObj = user.toObject();
        delete userObj.password;

        if(!user.isVerified){
            return res.status(400).json({msg: "Please verify your email before login", success: false, err: "Email not verified"})
        }


        const token = jwt.sign({
            _id: user._id,
            email: user.email
        }, process.env.JWT_SECRET)

        const options = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        };


        res.cookie("token", token, options)

        return res.status(200).json({
            user: userObj,
            msg: "User Logged Successfully"
        })

    } catch (error) {
        console.log(error)
    }
})


export const verifyEmail = asyncHandler(async (req, res) => {
    try {
        const { token } = req.query;

        const isValidToken = jwt.verify(token, process.env.JWT_SECRET)

        const user = await userModel.findOne({ email: isValidToken.email })

        if (!user) {
            return res.status(400).json({
                mgs: "Invalid Token",
                success: false,
                err: "User not found"
            })
        }

        user.isVerified = true;

        await user.save()

        return res.status(200).set("Content-Type", "text/html").send(getVerifiedMailTemplate())

    } catch (error) {
        console.log(error)
    }
})