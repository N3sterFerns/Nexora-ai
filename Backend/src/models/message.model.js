import mongoose from "mongoose";

const messageSchema = mongoose.Schema({
    content: {
        type: String,
        required: [true, "content is required"]
    },
    chat: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "chat"
    },
    role: {
        type: String,
        enum: ["ai", "user"],
        required: [true, "role is required"]
    }
}, { timeStamps: true })


const messageModel = mongoose.model("message", messageSchema)

export { messageModel }