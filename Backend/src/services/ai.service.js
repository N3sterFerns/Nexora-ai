import {
  AIMessage,
  HumanMessage,
  SystemMessage,
} from "@langchain/core/messages";
import { ChatMistralAI } from "@langchain/mistralai";
import { tool } from "@langchain/core/tools";
import { searchWeb } from "./webSearch.service.js";
import { createAgent } from "langchain";
import { z } from "zod";

const model = new ChatMistralAI({
  model: "mistral-large-latest",
});

// All agents tools
const searchWebTool = tool(searchWeb, {
  name: "searchInternet",
  description:
    "Use this tool to search the internet for up-to-date information. Input should be a search query string.",
  schema: z.object({
    query: z
      .string()
      .describe("The search query string to look up on the internet."),
  }),
});

// Agent Executor
const webAgent = createAgent({
  model,
  tools: [searchWebTool],
});

export async function* generateResponse(messages) {
  const messagesHistory = messages.map((message) => {
    if (message.role === "user") {
      return new HumanMessage(message.content);
    } else if (message.role === "ai") {
      return new AIMessage(message.content);
    }
  });
  const stream = await model.stream(messagesHistory);

  for await (const chunk of stream){
    const text = chunk.content || "";
    if(text){
      yield text;
    }
  }

  // return response.text;
}

export async function generateChatTitle(message) {
  const response = await model.invoke([
    new SystemMessage(
      "Generate a concise and descriptive title for the following conversation. The title should be no more than 4 words and should capture the main topic of the conversation. and don't use any symbols in the beginning and ending of the title",
    ),
    new HumanMessage(
      `generate a title for the following conversation: ${message}`,
    ),
  ]);
  return response.text;
}

export async function runWebSearch(query) {
  const result = await webAgent.invoke({
    messages: [{ role: "user", content: query }],
  });

  return result.messages[result.messages.length - 1].content;
}
