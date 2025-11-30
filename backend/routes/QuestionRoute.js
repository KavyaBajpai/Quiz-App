import express from 'express';
import { getQuestionsByTopic } from '../controllers/Questions.js';

const questionRouter = express.Router();
questionRouter.get("/:topicId", getQuestionsByTopic);
export default questionRouter;