import { useLocation, Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Result() {
  const { state } = useLocation(); 
  const navigate = useNavigate();
  console.log("logging state: ",state)
  const handleClick = () => {
  navigate("/review", {
    state: {
      result: state.result,
      questions: state.questions,
      answers: state.answers
    }
  });
};


  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="bg-white max-w-md w-full p-8 rounded-xl shadow-lg border border-gray-200 text-center">

        <h1 className="text-3xl font-bold text-blue-600 mb-6">
          Quiz Results
        </h1>

        <div className="space-y-3 text-lg font-medium text-gray-700">
          <p>Total Questions: <span className="font-semibold">{state.result.total}</span></p>
          <p className="text-green-600">
            Correct: <span className="font-semibold">{state.result.correct}</span>
          </p>
          <p className="text-red-600">
            Incorrect: <span className="font-semibold">{state.result.incorrect}</span>
          </p>
        </div>

        <hr className="my-6" />

        <div className="text-2xl font-bold text-gray-800 mb-6">
          Score: {Math.round((state.result.correct / state.result.total) * 100)}%
        </div>

        <div className="flex gap-3 justify-center items-center">
          <Link to="/">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition shadow-md">
            Go Back Home
          </button>
        </Link>

        
          <button onClick={handleClick} className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition shadow-md">
            See Review
          </button>
        
        </div>

      </div>
    </div>
  );
}

export default Result;
