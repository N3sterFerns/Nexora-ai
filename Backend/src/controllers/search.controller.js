import { runWebSearch } from "../services/ai.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";



export const searchingOptions = asyncHandler(async (req, res)=>{
    const { query, mode } = req.body;

  if (mode === "web") {
    const result = await runWebSearch(query);
    return res.status(200).json({ result });
  }

  res.status(400).json({ error: "Mode not supported yet" });
})