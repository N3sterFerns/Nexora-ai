import { ChatGoogle } from "@langchain/google";

const model = new ChatGoogle({
  apiKey: process.env.GOOGLE_API_KEY,
  model: "gemini-2.5-flash",
});



export function testAi(){
    model.invoke("Hello, how are you?").then((res)=>{
        console.log(res.text)
    }).catch((err)=>{
        console.log(err)
    })
}