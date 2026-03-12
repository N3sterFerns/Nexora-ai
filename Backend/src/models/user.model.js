import mongoose from "mongoose";
import bcrypt from "bcrypt"


const userSchema = mongoose.Schema({
    username:{
        type: String,
        required: [true, "Username is required"]
    },
    email:{
        type: String,
        required: [true, "Email is required"]
    },
    password:{
        type: String,
        required: [true, "Password is required"],
        select: false
    },
    isVerified:{
        type: Boolean,
        default: false
    },

}, {timeStamps: true})

userSchema.pre("save", async function () {
    if(!this.isModified("password")) return 
    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password, salt)
})

userSchema.methods.comparePassword = async function (password){
    return await bcrypt.compare(password, this.password)
}


const userModel = mongoose.model("user", userSchema)

export {userModel}