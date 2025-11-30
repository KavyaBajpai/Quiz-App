import Question from "../models/Question.js";

export const submitQuiz = async (req, res) => {
  const { answers } = req.body;

  try {
    let correct = 0;

    for (const ans of answers) {
      const q = await Question.findById(ans.questionId);
      console.log(q);
      if (q && q.correctIndex === ans.selected) {
        correct++;
      }
    }

    const total = answers.length;

    res.json({
      success: true,
      total,
      correct,
      incorrect: total - correct
    });

  } catch (error) {
    console.error("Error submitting quiz:", error);
    res.status(500).json({
      success: false,
      message: "Failed to evaluate quiz"
    });
  }
};
