import express from "express";
import { submitQuiz } from "../controllers/Submit.js";

const submitRouter = express.Router();

submitRouter.post("/", submitQuiz);

export default submitRouter;
