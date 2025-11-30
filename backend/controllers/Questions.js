import Question from "../models/Question.js";
import mongoose from "mongoose";

import QuizTopic from "../models/QuizTopic.js";


export const getQuestionsByTopic = async (req, res) => {
  const { topicId } = req.params;

  try {
    console.log("topic id:", topicId);

    
    const topicDoc = await QuizTopic.findById(topicId);
    if (!topicDoc) {
      return res.status(404).json({
        success: false,
        message: "Topic not found"
      });
    }

    console.log("Topic name:", topicDoc.name);

    const questions = await Question.aggregate([
      { $match: { topic: topicDoc.name } },
      { $sample: { size: 2 } }
    ]);

    console.log("Fetched questions:", questions);

    const safeQuestions = questions.map(q => ({
      _id: q._id,
      question: q.question,
      options: q.options
    }));

    res.json({
      success: true,
      questions: safeQuestions
    });

  } catch (error) {
    console.error("Error fetching questions:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch questions"
    });
  }
};


