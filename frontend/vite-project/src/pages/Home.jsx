import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Home() {
  const [topics, setTopics] = useState([]);

  useEffect(() => {
    const fetchTopics = async () => {
      const res = await axios.get("http://localhost:4000/api/topics/quiztopics");
      setTopics(res.data.topics);
      console.log(res.data.topics)
    };
    fetchTopics();
  }, []);

  return (
    <>
    
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      
    
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Select a Quiz Topic
      </h1>


      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

        {topics.map(topic => (
          <Link
            key={topic._id}
            to={`/questions/${topic._id}`}
            className="bg-white shadow-md hover:shadow-lg transition p-6 rounded-xl border border-gray-200"
          >
            <button className="w-full text-xl font-semibold text-blue-600 hover:text-blue-800 transition">
              {topic.name.toUpperCase()}
            </button>
          </Link>
        ))}

      </div>
      
    </div>
    
    </>
  );
}

export default Home;
