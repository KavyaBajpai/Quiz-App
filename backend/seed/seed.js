
import mongoose from "mongoose";
import dotenv from "dotenv";
import QuizTopic from "../models/QuizTopic.js";
import Question from "../models/Question.js";
import { topics, questions } from "./data.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

const startSeeding = async () => {
  try {
    console.log("connecting to db");
    await mongoose.connect(MONGO_URI, {
  dbName: "myDatabase"  
});


    await QuizTopic.deleteMany({});
    await Question.deleteMany({});

    console.log("old data cleared.");

    await QuizTopic.insertMany(topics);
    console.log("topics inserted.");

    await Question.insertMany(questions);
    console.log("questions inserted.");

    console.log("seeding done");
    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

startSeeding();
