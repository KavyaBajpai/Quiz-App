import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import axios from "axios";

function Review() {
  const { state } = useLocation();
  console.log("state reeived", state);
  const { result, questions, answers } = state;
  const [fullQ, setFullQ] = useState([]);
//   console.log("logging result", result);
//   console.log("logging questions", questions);
//   console.log("logging answers", answers);

  useEffect(()=>{
     const getQuestions = async () => {
        console.log("running the function")
        const response = await axios.post("http://localhost:4000/api/questions/byId", {
            questions
        });

       setFullQ(response.data.fullQuestions);
       console.log("logging res ", response);
       console.log("logging fullQ", fullQ)
     }

     getQuestions();
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">

      <h1 className="text-3xl font-bold text-blue-600 mb-6">
        Answer Review
      </h1>

      <div className="max-w-3xl w-full space-y-6">
        {fullQ.map((q, index) => {
          const userAnswer = answers[q._id];
          const correctAnswer = q.correctIndex;
        //   console.log(q._id);
        //   console.log(userAnswer);
        //   console.log(correctAnswer)
          const isCorrect = userAnswer === correctAnswer;

          return (
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-300"
            >
              <h2 className="text-lg font-semibold mb-4">
                {index + 1}. {q.question}
              </h2>

              
              <div className="mb-2">
                <p className="font-medium">Your Answer:</p>

                <p className={
                  isCorrect
                    ? "text-green-600 font-semibold"
                    : "text-red-600 font-semibold"
                }>
                  {userAnswer !== -1 ? q.options[userAnswer] : "Not Answered"}
                </p>
              </div>

              
              {!isCorrect && (
                <div className="mb-2">
                  <p className="font-medium">Correct Answer:</p>
                  <p className="text-green-700 font-semibold">
                    {q.options[correctAnswer]}
                  </p>
                </div>
              )}

              
              <div className="mt-4">
                <p className="font-medium">Explanation:</p>
                <p className="text-gray-700">{q.explanation}</p>
              </div>
            </div>
          );
        })}
      </div>

      
      <div className="mt-8">
        <Link to="/">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition shadow-md">
            Go Back Home
          </button>
        </Link>
      </div>

    </div>
    
  );
}

export default Review;
