import { tavily }  from "@tavily/core";

const tvly = tavily({ apiKey: process.env.TAVILY_KEY, });

export const searchWeb = async ({query})=>{
    return await await tvly.search(query);
}


