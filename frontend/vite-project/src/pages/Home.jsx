import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Home() {
  const [topics, setTopics] = useState([]);
  const API = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    const fetchTopics = async () => {
      const res = await axios.get(`${API}/api/topics/quiztopics`);
      setTopics(res.data.topics);
      console.log(res.data.topics)
    };
    fetchTopics();
  }, []);

  return (
    <>
      <div className="min-h-screen bg-[#f6f2eb] flex flex-col items-center p-6">

        <h1 className="text-3xl font-bold text-[#4b3f35] mb-6">
          Select a Quiz Topic
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

          {topics.map(topic => (
            <Link
              key={topic._id}
              to={`/questions/${topic._id}`}
              className="bg-[#fffdf8] shadow-sm hover:shadow-lg transition p-6 rounded-xl border border-[#e5dfd4] hover:bg-[#f1ebe2]"
            >
              <button className="w-full text-xl font-semibold text-[#6b5648] hover:text-[#4b3f35] transition">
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
