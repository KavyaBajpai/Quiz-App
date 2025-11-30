// seed/data.js

export const topics = [
  { name: "javascript" },
  { name: "aptitude" },
  { name: "gk" }
];

export const questions = [
  // ----------------- JavaScript -----------------
  {
    topic: "javascript",
    question: "What is the output of `typeof null`?",
    options: ["null", "object", "undefined", "boolean"],
    correctIndex: 1,
    explanation: "In JavaScript, `typeof null` is historically 'object'."
  },
  {
    topic: "javascript",
    question: "Which keyword declares a block-scoped variable?",
    options: ["var", "let", "const", "static"],
    correctIndex: 1,
    explanation: "`let` declares a block-scoped variable."
  },

  // ----------------- Aptitude -----------------
  {
    topic: "aptitude",
    question: "If a train travels 60 km in 1.5 hours, what is its speed?",
    options: ["30 km/h", "40 km/h", "45 km/h", "60 km/h"],
    correctIndex: 2,
    explanation: "Speed = Distance / Time = 60 / 1.5 = 40 km/h."
  },
  {
    topic: "aptitude",
    question: "What is 25% of 240?",
    options: ["40", "50", "60", "80"],
    correctIndex: 2,
    explanation: "25% of 240 = 0.25 × 240 = 60."
  },

  // ----------------- GK -----------------
  {
    topic: "gk",
    question: "Who is known as the Father of the Indian Constitution?",
    options: [
      "Jawaharlal Nehru",
      "Dr. B.R. Ambedkar",
      "Mahatma Gandhi",
      "Sardar Patel"
    ],
    correctIndex: 1,
    explanation: "Dr. B.R. Ambedkar was the Chairman of the Drafting Committee."
  },
  {
    topic: "gk",
    question: "Which is the largest ocean in the world?",
    options: ["Atlantic", "Pacific", "Indian", "Arctic"],
    correctIndex: 1,
    explanation: "The Pacific Ocean is the largest."
  }
];
