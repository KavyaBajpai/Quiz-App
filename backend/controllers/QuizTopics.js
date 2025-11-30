import QuizTopic from "../models/QuizTopic.js";

export const getQuizTopics = async (req, res) => {
    try{
        const topics = await QuizTopic.find({}, "name");
        
        res.status(200).json({
            success: true,
            topics
        });
    }
    catch(error){
        console.error("Error fetching quiz topics:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch quiz topics",
    });
    }
};