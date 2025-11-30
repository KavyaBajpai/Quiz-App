
import mongoose from "mongoose";

const QuestionSchema = new mongoose.Schema({
  topic: {
    type: String,  
    required: true,
  },
  question: {
    type: String,
    required: true,
  },
  options: {
    type: [String],          
    required: true,
    validate: arr => arr.length === 4,
  },
  correctIndex: {
    type: Number,            
    required: true,
  },
  explanation: {
    type: String,             
    required: true,
  }
});

export default mongoose.models.Question ||
  mongoose.model("Question", QuestionSchema);
