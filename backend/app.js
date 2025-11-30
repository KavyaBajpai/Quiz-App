import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import routes from "./routes/index.js";
import connectDB from "./config/db.js";
import topicRouter from "./routes/QuizTopicRoute.js";
import questionRouter from "./routes/QuestionRoute.js";
import submitRouter from "./routes/SubmitRoute.js";
dotenv.config();

const app = express();

connectDB();


app.use(express.json());
app.use(cors());


app.use("/api", routes);
app.use("/api/topics", topicRouter);
app.use("/api/questions", questionRouter);
app.use("/api/submit", submitRouter)


// app.get("/", (req, res) => {
//   res.send("Server is running...");
// });

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
