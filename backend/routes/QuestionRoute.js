import express from 'express';
import { getQuestionsByTopic, getQuestionsByID } from '../controllers/Questions.js';

const questionRouter = express.Router();
questionRouter.get("/:topicId", getQuestionsByTopic);
questionRouter.post("/byId", getQuestionsByID );
export default questionRouter;