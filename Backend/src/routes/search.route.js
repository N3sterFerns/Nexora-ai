import express from "express"
import { authVerify } from "../middlewares/auth.middleware.js";
import { searchingOptions } from "../controllers/search.controller.js";

const searchRouter = express.Router();

searchRouter.post('/', authVerify,searchingOptions);


export default searchRouter