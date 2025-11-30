// seed/data.js

export const topics = [
  { name: "javascript" },
  { name: "aptitude" },
  { name: "gk" },
  { name: "html" },
  { name: "css" },
  { name: "react" },
  { name: "database" }
];

export const questions = [
  // ----------------- JavaScript -----------------
  // ----------------- JAVASCRIPT (20 questions) -----------------

{
  topic: "javascript",
  question: "Which company developed JavaScript?",
  options: ["Microsoft", "Sun Microsystems", "Netscape", "Oracle"],
  correctIndex: 2,
  explanation: "JavaScript was created by Brendan Eich at Netscape."
},
{
  topic: "javascript",
  question: "What is the output of typeof NaN?",
  options: ["number", "NaN", "undefined", "object"],
  correctIndex: 0,
  explanation: "NaN is a special numeric value in JavaScript."
},
{
  topic: "javascript",
  question: "Which method converts JSON data to a JavaScript object?",
  options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "Object.json()"],
  correctIndex: 0,
  explanation: "JSON.parse() converts JSON strings to JS objects."
},
{
  topic: "javascript",
  question: "Which symbol is used for strict equality comparison?",
  options: ["==", "===", "!=", "="],
  correctIndex: 2,
  explanation: "=== checks value and type."
},
{
  topic: "javascript",
  question: "Which keyword declares a block-scoped variable?",
  options: ["var", "let", "static", "define"],
  correctIndex: 1,
  explanation: "let declares block-scoped variables."
},
{
  topic: "javascript",
  question: "What is the output of 0 == '0'?",
  options: ["true", "false", "undefined", "error"],
  correctIndex: 0,
  explanation: "== performs type coercion."
},
{
  topic: "javascript",
  question: "What is a closure in JavaScript?",
  options: [
    "A function inside an object",
    "A function with access to its outer scope",
    "A function with no return value",
    "A loop inside a function"
  ],
  correctIndex: 1,
  explanation: "Closures allow access to variables from an outer function."
},
{
  topic: "javascript",
  question: "Which array method adds an element to the end?",
  options: ["push()", "pop()", "shift()", "unshift()"],
  correctIndex: 0,
  explanation: "push() appends elements."
},
{
  topic: "javascript",
  question: "Which array method removes the last element?",
  options: ["push()", "pop()", "shift()", "splice()"],
  correctIndex: 1,
  explanation: "pop() removes and returns the last element."
},
{
  topic: "javascript",
  question: "What does the map() method return?",
  options: ["Modified array", "New array", "Object", "Boolean"],
  correctIndex: 1,
  explanation: "map() returns a new transformed array."
},
{
  topic: "javascript",
  question: "Which function is used to delay execution?",
  options: ["setTimeout()", "setInterval()", "delay()", "timeout()"],
  correctIndex: 0,
  explanation: "setTimeout() executes after a delay."
},
{
  topic: "javascript",
  question: "What is the default value of an uninitialized variable?",
  options: ["null", "undefined", "0", "false"],
  correctIndex: 1,
  explanation: "Uninitialized variables are 'undefined'."
},
{
  topic: "javascript",
  question: "Which operator is used to spread elements of an array?",
  options: ["...", "::", "**", "==>"],
  correctIndex: 0,
  explanation: "The spread operator (...) expands iterable values."
},
{
  topic: "javascript",
  question: "Which keyword prevents object modification?",
  options: ["freeze", "prevent", "const", "Object.freeze()"],
  correctIndex: 3,
  explanation: "Object.freeze() prevents changes to an object."
},
{
  topic: "javascript",
  question: "Which method is used to convert a number to a string?",
  options: ["String()", "toString()", "numString()", "convert()"],
  correctIndex: 1,
  explanation: "toString() converts numbers to string format."
},
{
  topic: "javascript",
  question: "What is the output of Boolean(0)?",
  options: ["true", "false", "undefined", "error"],
  correctIndex: 1,
  explanation: "0 is a falsy value, so Boolean(0) returns false."
},
{
  topic: "javascript",
  question: "Which array method filters values?",
  options: ["filter()", "map()", "reduce()", "slice()"],
  correctIndex: 0,
  explanation: "filter() returns elements that satisfy a condition."
},
{
  topic: "javascript",
  question: "Which keyword creates a constant variable?",
  options: ["static", "const", "define", "constant"],
  correctIndex: 1,
  explanation: "const prevents reassignment."
},
{
  topic: "javascript",
  question: "What is the output of '5' - 2?",
  options: ["3", "52", "NaN", "undefined"],
  correctIndex: 0,
  explanation: "The minus operator converts string to number."
},
{
  topic: "javascript",
  question: "Which statement stops a loop?",
  options: ["break", "stop", "exit", "halt"],
  correctIndex: 0,
  explanation: "break exits loops or switch cases."
},


  // ----------------- Aptitude -----------------
  // ----------------- APTITUDE (20 questions) -----------------

{
  topic: "aptitude",
  question: "What is the value of 15% of 80?",
  options: ["10", "12", "15", "18"],
  correctIndex: 1,
  explanation: "15% × 80 = 0.15 × 80 = 12."
},
{
  topic: "aptitude",
  question: "Find the average of 6, 8, 10, 12.",
  options: ["8", "9", "10", "11"],
  correctIndex: 1,
  explanation: "(6 + 8 + 10 + 12) / 4 = 36 / 4 = 9."
},
{
  topic: "aptitude",
  question: "If a train covers 90 km in 1.5 hours, what is its speed?",
  options: ["45 km/h", "50 km/h", "55 km/h", "60 km/h"],
  correctIndex: 3,
  explanation: "Speed = Distance / Time = 90 / 1.5 = 60 km/h."
},
{
  topic: "aptitude",
  question: "What is 25% of 240?",
  options: ["40", "50", "60", "80"],
  correctIndex: 2,
  explanation: "25% × 240 = 0.25 × 240 = 60."
},
{
  topic: "aptitude",
  question: "A number is increased from 200 to 260. What is the percentage increase?",
  options: ["20%", "25%", "30%", "35%"],
  correctIndex: 1,
  explanation: "Increase = 60; 60/200 × 100 = 30%."
},
{
  topic: "aptitude",
  question: "What is the LCM of 12 and 18?",
  options: ["24", "30", "36", "48"],
  correctIndex: 2,
  explanation: "Prime factors → 12: 2²×3, 18: 2×3² → LCM = 2²×3² = 36."
},
{
  topic: "aptitude",
  question: "Find the HCF of 36 and 48.",
  options: ["6", "8", "12", "18"],
  correctIndex: 2,
  explanation: "HCF(36,48) = 12."
},
{
  topic: "aptitude",
  question: "Simplify: 72 ÷ 6 × 4",
  options: ["32", "36", "48", "54"],
  correctIndex: 2,
  explanation: "72 ÷ 6 = 12; 12 × 4 = 48."
},
{
  topic: "aptitude",
  question: "If selling price is 150 and cost price is 100, profit% is?",
  options: ["40%", "45%", "50%", "60%"],
  correctIndex: 2,
  explanation: "Profit = 50 → 50/100 × 100 = 50%."
},
{
  topic: "aptitude",
  question: "What is the simple interest on ₹5000 at 10% for 2 years?",
  options: ["1000", "800", "1200", "900"],
  correctIndex: 0,
  explanation: "SI = PRT/100 = 5000×10×2/100 = 1000."
},
{
  topic: "aptitude",
  question: "Solve: √196",
  options: ["12", "13", "14", "15"],
  correctIndex: 2,
  explanation: "14×14 = 196."
},
{
  topic: "aptitude",
  question: "Find the ratio of 2 hours to 90 minutes.",
  options: ["2:1", "4:3", "3:2", "5:3"],
  correctIndex: 1,
  explanation: "2 hours = 120 mins → 120:90 = 4:3."
},
{
  topic: "aptitude",
  question: "A man walks 4 km east and 3 km north. Distance from start?",
  options: ["5 km", "6 km", "7 km", "8 km"],
  correctIndex: 0,
  explanation: "Using Pythagoras: √(4²+3²)=5."
},
{
  topic: "aptitude",
  question: "If 5 men complete a work in 12 days, how long will 10 men take?",
  options: ["4 days", "5 days", "6 days", "8 days"],
  correctIndex: 2,
  explanation: "Men doubled → time is halved → 12/2 = 6."
},
{
  topic: "aptitude",
  question: "Simplify: 1/2 + 1/3",
  options: ["5/6", "2/5", "3/4", "1/4"],
  correctIndex: 0,
  explanation: "LCM = 6 → (3+2)/6 = 5/6."
},
{
  topic: "aptitude",
  question: "Convert 0.75 into percentage.",
  options: ["65%", "70%", "75%", "80%"],
  correctIndex: 2,
  explanation: "0.75 × 100 = 75%."
},
{
  topic: "aptitude",
  question: "A shopkeeper offers 20% discount on ₹800. Final price?",
  options: ["₹650", "₹640", "₹700", "₹720"],
  correctIndex: 3,
  explanation: "20% of 800 = 160; 800 - 160 = 640."
},
{
  topic: "aptitude",
  question: "Solve: 18 × 5 ÷ 3",
  options: ["25", "26", "30", "24"],
  correctIndex: 2,
  explanation: "18×5=90; 90÷3=30."
},
{
  topic: "aptitude",
  question: "If 40% of a number is 32, what is the number?",
  options: ["60", "70", "75", "80"],
  correctIndex: 3,
  explanation: "32 = 0.4 × x → x = 80."
},
{
  topic: "aptitude",
  question: "Find the next number: 5, 10, 20, 40, __",
  options: ["45", "50", "60", "80"],
  correctIndex: 3,
  explanation: "Pattern: multiply by 2 each step."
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
  },
  // ----------------- HTML (20 questions) -----------------
{
  topic: "html",
  question: "What does HTML stand for?",
  options: ["Hyper Text Markup Language", "High Tech Machine Language", "Hyperlinks Text Making Language", "None"],
  correctIndex: 0,
  explanation: "HTML is a markup language used to structure web pages."
},
{
  topic: "html",
  question: "Which tag is used for the largest heading?",
  options: ["<heading>", "<h6>", "<h1>", "<title>"],
  correctIndex: 2,
  explanation: "<h1> defines the largest heading."
},
{
  topic: "html",
  question: "Which tag is used to insert an image?",
  options: ["<img>", "<image>", "<pic>", "<src>"],
  correctIndex: 0,
  explanation: "<img> tag is used for images."
},
{
  topic: "html",
  question: "What attribute provides alternate text for an image?",
  options: ["src", "alt", "title", "href"],
  correctIndex: 1,
  explanation: "The alt attribute specifies alternative text."
},
{
  topic: "html",
  question: "Which tag is used to create a hyperlink?",
  options: ["<a>", "<link>", "<href>", "<nav>"],
  correctIndex: 0,
  explanation: "<a> tag creates links."
},
{
  topic: "html",
  question: "Which element defines a table row?",
  options: ["<td>", "<tr>", "<table>", "<row>"],
  correctIndex: 1,
  explanation: "<tr> element creates table rows."
},
{
  topic: "html",
  question: "Which tag is used to create a list with bullets?",
  options: ["<ol>", "<ul>", "<li>", "<list>"],
  correctIndex: 1,
  explanation: "<ul> defines unordered lists."
},
{
  topic: "html",
  question: "Which tag creates an ordered list?",
  options: ["<ol>", "<ul>", "<li>", "<order>"],
  correctIndex: 0,
  explanation: "<ol> defines ordered lists."
},
{
  topic: "html",
  question: "What does the <br> tag do?",
  options: ["Breaks line", "Bold text", "Adds rule", "Starts paragraph"],
  correctIndex: 0,
  explanation: "<br> inserts a line break."
},
{
  topic: "html",
  question: "Which HTML tag is not closed?",
  options: ["<p>", "<br>", "<h1>", "<b>"],
  correctIndex: 1,
  explanation: "<br> is a self-closing tag."
},
{
  topic: "html",
  question: "Which tag is used for metadata?",
  options: ["<meta>", "<info>", "<script>", "<style>"],
  correctIndex: 0,
  explanation: "<meta> provides metadata about the document."
},
{
  topic: "html",
  question: "Which attribute is used to open a link in a new tab?",
  options: ["new", "open", "_blank", "_new"],
  correctIndex: 2,
  explanation: "target=\"_blank\" opens link in new tab."
},
{
  topic: "html",
  question: "Which element defines emphasized text?",
  options: ["<i>", "<em>", "<strong>", "<italic>"],
  correctIndex: 1,
  explanation: "<em> represents emphasis semantically."
},
{
  topic: "html",
  question: "Which tag creates a dropdown?",
  options: ["<input>", "<menu>", "<select>", "<dropdown>"],
  correctIndex: 2,
  explanation: "<select> creates a dropdown menu."
},
{
  topic: "html",
  question: "Which tag is used for table headings?",
  options: ["<th>", "<td>", "<thead>", "<heading>"],
  correctIndex: 0,
  explanation: "<th> defines table header cells."
},
{
  topic: "html",
  question: "Which attribute specifies the image source?",
  options: ["href", "src", "alt", "link"],
  correctIndex: 1,
  explanation: "src attribute defines image URL."
},
{
  topic: "html",
  question: "Which element defines bold text semantically?",
  options: ["<bold>", "<b>", "<strong>", "<strongtext>"],
  correctIndex: 2,
  explanation: "<strong> represents important text."
},
{
  topic: "html",
  question: "Which tag defines the footer for a webpage?",
  options: ["<bottom>", "<footer>", "<foot>", "<end>"],
  correctIndex: 1,
  explanation: "<footer> defines a footer section."
},
{
  topic: "html",
  question: "Which tag is used for inline frames?",
  options: ["<iframe>", "<frame>", "<window>", "<embed>"],
  correctIndex: 0,
  explanation: "<iframe> is used to embed external content."
},
{
  topic: "html",
  question: "Which element contains all visible page content?",
  options: ["<html>", "<body>", "<main>", "<view>"],
  correctIndex: 1,
  explanation: "<body> contains visible content."
}

];
