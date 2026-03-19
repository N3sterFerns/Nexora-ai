import { AIMessage, HumanMessage, SystemMessage } from "@langchain/core/messages";
import { ChatMistralAI } from "@langchain/mistralai"

const model = new ChatMistralAI({
    model: "mistral-large-latest",
})



export async function generateResponse(messages) {
    const messagesHistory = messages.map((message)=>{
        if(message.role === "user"){
            return new HumanMessage(message.content)
        }else if(message.role === "ai"){
            return new AIMessage(message.content)
        }
    })
    const response = await model.invoke(messagesHistory)
    return response.text;
}


export async function generateChatTitle(message){
    const response = await model.invoke([
        new SystemMessage("Generate a concise and descriptive title for the following conversation. The title should be no more than 4 words and should capture the main topic of the conversation."),
        new HumanMessage(`generate a title for the following conversation: ${message}`)
    ])
    return response.text;
}