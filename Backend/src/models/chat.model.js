import mongoose from "mongoose";

const chatSchema = mongoose.Schema({
    title:{
        type: String,
        required: [true, "title is required"]
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    }
}, {timeStamps: true})



const chatModel = mongoose.model("chat", chatSchema)

export {chatModel}