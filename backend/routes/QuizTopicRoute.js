import express from "express";
import { getQuizTopics } from "../controllers/QuizTopics.js";

const topicRouter = express.Router();

topicRouter.get("/quiztopics", getQuizTopics);

export default topicRouter;
