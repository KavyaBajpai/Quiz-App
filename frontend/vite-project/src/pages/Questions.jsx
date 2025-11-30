import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function Questions() {
  const { topicId } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const res = await axios.get(`http://localhost:4000/api/questions/${topicId}`);
        setQuestions(res.data.questions);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadQuestions();
  }, [topicId]);

  const handleSelect = (qid, index) => {
    setAnswers(prev => ({ ...prev, [qid]: index }));
  };

  const handleSubmit = async () => {
    const formatted = questions.map(q => ({
      questionId: q._id,
      selected: answers[q._id] ?? -1
    }));

    const res = await axios.post("http://localhost:4000/api/submit", { answers: formatted, questions: questions });
    console.log("result", res.data);
    navigate("/result", {
    state: {
    result: res.data,
    questions,
    answers
  }
});

  };

  if (loading)
    return (
      <div className="min-h-screen flex justify-center items-center text-xl font-semibold">
        Loading...
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
        Quiz Questions
      </h1>

      <div className="max-w-3xl mx-auto space-y-6">
        {questions.map((q, i) => (
          <div
            key={q._id}
            className="bg-white p-6 rounded-xl shadow-md border border-gray-200"
          >
            <h3 className="text-lg font-semibold mb-4">
              {i + 1}. {q.question}
            </h3>

            <div className="space-y-2">
              {q.options.map((op, idx) => (
                <label
                  key={idx}
                  className="flex items-center space-x-3 p-2 border rounded-lg cursor-pointer hover:bg-gray-50"
                >
                  <input
                    type="radio"
                    name={q._id}
                    className="w-4 h-4 text-blue-600"
                    onChange={() => handleSelect(q._id, idx)}
                  />
                  <span className="text-gray-800">{op}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

    
      <div className="text-center mt-8">
        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition shadow-md"
        >
          Submit Quiz
        </button>
      </div>
    </div>
  );
}

export default Questions;
