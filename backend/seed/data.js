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
  // ----------------- GENERAL KNOWLEDGE (20 questions) -----------------

{
  topic: "gk",
  question: "Who is known as the Father of the Nation in India?",
  options: ["Jawaharlal Nehru", "Subhash Chandra Bose", "Mahatma Gandhi", "Sardar Patel"],
  correctIndex: 2,
  explanation: "Mahatma Gandhi is known as the Father of the Nation."
},
{
  topic: "gk",
  question: "Which planet is known as the Red Planet?",
  options: ["Earth", "Mars", "Jupiter", "Venus"],
  correctIndex: 1,
  explanation: "Mars appears red due to iron oxide dust."
},
{
  topic: "gk",
  question: "What is the capital of Japan?",
  options: ["Beijing", "Seoul", "Tokyo", "Kyoto"],
  correctIndex: 2,
  explanation: "Tokyo is the capital of Japan."
},
{
  topic: "gk",
  question: "Which gas do plants release during photosynthesis?",
  options: ["Carbon Dioxide", "Nitrogen", "Oxygen", "Hydrogen"],
  correctIndex: 2,
  explanation: "Plants release oxygen during photosynthesis."
},
{
  topic: "gk",
  question: "Who invented the telephone?",
  options: ["Alexander Graham Bell", "Thomas Edison", "Nikola Tesla", "James Watt"],
  correctIndex: 0,
  explanation: "Alexander Graham Bell invented the telephone."
},
{
  topic: "gk",
  question: "Which is the largest ocean in the world?",
  options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
  correctIndex: 3,
  explanation: "Pacific Ocean is the largest ocean."
},
{
  topic: "gk",
  question: "Where is the Eiffel Tower located?",
  options: ["London", "New York", "Paris", "Rome"],
  correctIndex: 2,
  explanation: "Eiffel Tower is in Paris, France."
},
{
  topic: "gk",
  question: "Which is the smallest continent?",
  options: ["Australia", "Europe", "Antarctica", "South America"],
  correctIndex: 0,
  explanation: "Australia is the smallest continent."
},
{
  topic: "gk",
  question: "Who discovered gravity?",
  options: ["Einstein", "Newton", "Galileo", "Tesla"],
  correctIndex: 1,
  explanation: "Sir Isaac Newton discovered gravity."
},
{
  topic: "gk",
  question: "Which country gifted the Statue of Liberty to the USA?",
  options: ["Germany", "Italy", "France", "Spain"],
  correctIndex: 2,
  explanation: "France gifted the Statue of Liberty."
},
{
  topic: "gk",
  question: "Which is the longest river in the world?",
  options: ["Amazon", "Nile", "Ganga", "Mississippi"],
  correctIndex: 1,
  explanation: "Nile is traditionally considered the longest river."
},
{
  topic: "gk",
  question: "Which is the national currency of the UK?",
  options: ["Euro", "Dollar", "Pound Sterling", "Franc"],
  correctIndex: 2,
  explanation: "UK uses Pound Sterling (£)."
},
{
  topic: "gk",
  question: "What is the capital of Australia?",
  options: ["Sydney", "Melbourne", "Canberra", "Perth"],
  correctIndex: 2,
  explanation: "Canberra is the capital of Australia."
},
{
  topic: "gk",
  question: "Who wrote the Indian National Anthem?",
  options: ["Bankim Chandra Chatterjee", "Rabindranath Tagore", "Sarojini Naidu", "Mahatma Gandhi"],
  correctIndex: 1,
  explanation: "Rabindranath Tagore wrote 'Jana Gana Mana'."
},
{
  topic: "gk",
  question: "What is the boiling point of water?",
  options: ["50°C", "75°C", "100°C", "150°C"],
  correctIndex: 2,
  explanation: "Water boils at 100°C at standard atmospheric pressure."
},
{
  topic: "gk",
  question: "Which animal is known as the Ship of the Desert?",
  options: ["Horse", "Camel", "Elephant", "Yak"],
  correctIndex: 1,
  explanation: "Camel is called the Ship of the Desert."
},
{
  topic: "gk",
  question: "Which country hosted the 2020 Summer Olympics?",
  options: ["China", "Japan", "USA", "UK"],
  correctIndex: 1,
  explanation: "Tokyo, Japan hosted the 2020 Olympics (held in 2021 due to COVID)."
},
{
  topic: "gk",
  question: "Where is the Taj Mahal located?",
  options: ["Delhi", "Mumbai", "Agra", "Jaipur"],
  correctIndex: 2,
  explanation: "Taj Mahal is located in Agra."
},
{
  topic: "gk",
  question: "Which metal is liquid at room temperature?",
  options: ["Mercury", "Lead", "Gold", "Silver"],
  correctIndex: 0,
  explanation: "Mercury is liquid at room temperature."
},
{
  topic: "gk",
  question: "Which is the fastest land animal?",
  options: ["Cheetah", "Lion", "Tiger", "Horse"],
  correctIndex: 0,
  explanation: "Cheetah is the fastest land animal."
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
},
// ----------------- CSS (20 questions) -----------------

{
  topic: "css",
  question: "What does CSS stand for?",
  options: ["Colorful Style Sheets", "Creative Style Syntax", "Cascading Style Sheets", "Computer Style System"],
  correctIndex: 2,
  explanation: "CSS stands for Cascading Style Sheets."
},
{
  topic: "css",
  question: "Which property is used to change text color?",
  options: ["text-color", "font-color", "color", "text-style"],
  correctIndex: 2,
  explanation: "The color property sets the text color."
},
{
  topic: "css",
  question: "Which CSS property controls the text size?",
  options: ["font-style", "text-size", "font-size", "size"],
  correctIndex: 2,
  explanation: "font-size sets the size of the text."
},
{
  topic: "css",
  question: "How do you make text bold in CSS?",
  options: ["font-weight: bold;", "text-bold: true;", "style: bold;", "font: bold;"],
  correctIndex: 0,
  explanation: "font-weight: bold; makes text bold."
},
{
  topic: "css",
  question: "Which property sets the background color?",
  options: ["bgcolor", "background-color", "color-background", "bg"],
  correctIndex: 1,
  explanation: "background-color sets background color."
},
{
  topic: "css",
  question: "Which property controls the space inside a box?",
  options: ["margin", "spacing", "padding", "border"],
  correctIndex: 2,
  explanation: "Padding controls inner spacing."
},
{
  topic: "css",
  question: "Which property controls the space outside a box?",
  options: ["padding", "margin", "border-spacing", "gap"],
  correctIndex: 1,
  explanation: "Margin defines the outside space around an element."
},
{
  topic: "css",
  question: "Which property sets the font?",
  options: ["font-family", "font-weight", "font-text", "font-name"],
  correctIndex: 0,
  explanation: "font-family sets the typeface."
},
{
  topic: "css",
  question: "Which unit is relative to the root font size?",
  options: ["em", "px", "rem", "%"],
  correctIndex: 2,
  explanation: "rem units are relative to root html font size."
},
{
  topic: "css",
  question: "What does display: flex do?",
  options: [
    "Aligns elements vertically",
    "Creates block-level text",
    "Enables flexible box layout",
    "Makes text bold"
  ],
  correctIndex: 2,
  explanation: "display: flex activates flexbox layout."
},
{
  topic: "css",
  question: "Which property aligns items horizontally in flexbox?",
  options: ["align-items", "justify-content", "flex-horizontal", "position"],
  correctIndex: 1,
  explanation: "justify-content aligns items horizontally."
},
{
  topic: "css",
  question: "Which property aligns items vertically in flexbox?",
  options: ["justify-content", "align-items", "flex-vertical", "order"],
  correctIndex: 1,
  explanation: "align-items aligns items vertically."
},
{
  topic: "css",
  question: "Which property is used to make text italic?",
  options: ["font-weight", "font-style", "text-decoration", "font-type"],
  correctIndex: 1,
  explanation: "font-style: italic makes text italic."
},
{
  topic: "css",
  question: "Which CSS property adds a shadow around a box?",
  options: ["text-shadow", "border-shadow", "shadow-box", "box-shadow"],
  correctIndex: 3,
  explanation: "box-shadow is used for element shadows."
},
{
  topic: "css",
  question: "How do you center a block element horizontally?",
  options: [
    "margin: auto;",
    "text-align: center;",
    "align-center: true;",
    "justify-content: center;"
  ],
  correctIndex: 0,
  explanation: "margin: auto horizontally centers a block element."
},
{
  topic: "css",
  question: "Which property controls the layering order?",
  options: ["layer", "z-index", "stack", "position"],
  correctIndex: 1,
  explanation: "z-index controls stacking order."
},
{
  topic: "css",
  question: "Which position value keeps an element fixed while scrolling?",
  options: ["absolute", "static", "relative", "fixed"],
  correctIndex: 3,
  explanation: "position: fixed keeps element fixed on screen."
},
{
  topic: "css",
  question: "Which keyword repeats a background image?",
  options: ["repeat", "loop", "bg-repeat", "repeat-image"],
  correctIndex: 0,
  explanation: "background-repeat: repeat is the default behavior."
},
{
  topic: "css",
  question: "How do you remove underline from a link?",
  options: ["font-style: none;", "text-underline: none;", "text-decoration: none;", "remove-underline"],
  correctIndex: 2,
  explanation: "text-decoration: none removes underline."
},
{
  topic: "css",
  question: "Which property rounds the corners of a box?",
  options: ["border-width", "border-radius", "corners", "padding"],
  correctIndex: 1,
  explanation: "border-radius rounds the corners."
},
// ----------------- REACT (20 questions) -----------------

{
  topic: "react",
  question: "What is React primarily used for?",
  options: ["Backend services", "Building user interfaces", "Database queries", "Operating systems"],
  correctIndex: 1,
  explanation: "React is a JavaScript library for building UIs."
},
{
  topic: "react",
  question: "Who developed React?",
  options: ["Google", "Facebook", "Microsoft", "Amazon"],
  correctIndex: 1,
  explanation: "React was created by Facebook (now Meta)."
},
{
  topic: "react",
  question: "What is JSX?",
  options: ["A CSS framework", "JavaScript XML", "Backend template", "React server"],
  correctIndex: 1,
  explanation: "JSX allows HTML-like syntax inside JavaScript."
},
{
  topic: "react",
  question: "Which hook is used to manage state?",
  options: ["useEffect", "useState", "useRef", "useContext"],
  correctIndex: 1,
  explanation: "useState creates and manages component state."
},
{
  topic: "react",
  question: "Which hook handles side effects?",
  options: ["useState", "useEffect", "useReducer", "useCallback"],
  correctIndex: 1,
  explanation: "useEffect manages API calls, timers, etc."
},
{
  topic: "react",
  question: "React components must return ___?",
  options: ["A number", "A function", "JSX", "A database"],
  correctIndex: 2,
  explanation: "Components return JSX."
},
{
  topic: "react",
  question: "Which statement is true about props?",
  options: ["Props are immutable", "Props can be changed", "Props store component state", "Props run effects"],
  correctIndex: 0,
  explanation: "Props are read-only."
},
{
  topic: "react",
  question: "Which hook lets us create a reference?",
  options: ["useId", "useEffect", "useRef", "useState"],
  correctIndex: 2,
  explanation: "useRef creates a mutable reference object."
},
{
  topic: "react",
  question: "React uses which type of DOM?",
  options: ["Real DOM", "Shadow DOM", "Virtual DOM", "Hybrid DOM"],
  correctIndex: 2,
  explanation: "React uses Virtual DOM for fast rendering."
},
{
  topic: "react",
  question: "What is the correct way to pass props?",
  options: ["<Comp props='data'>", "<Comp name='John' />", "<Comp.{value}>", "<Comp value()>"],
  correctIndex: 1,
  explanation: "Props are passed as attributes."
},
{
  topic: "react",
  question: "What is the purpose of useEffect's dependency array?",
  options: ["To store HTML", "To control when effect runs", "To update CSS", "To run SQL queries"],
  correctIndex: 1,
  explanation: "Dependency array controls re-runs of the effect."
},
{
  topic: "react",
  question: "How do we prevent re-renders of a function?",
  options: ["useMemo", "useCallback", "useEffect", "useRef"],
  correctIndex: 1,
  explanation: "useCallback memoizes functions."
},
{
  topic: "react",
  question: "Which hook memoizes expensive calculations?",
  options: ["useState", "useEffect", "useMemo", "useRef"],
  correctIndex: 2,
  explanation: "useMemo memoizes values."
},
{
  topic: "react",
  question: "React must import this to create components:",
  options: ["import UI from 'react'", "import * from 'react-dom'", "import React from 'react'", "No import needed now"],
  correctIndex: 3,
  explanation: "Since React 17+, importing React is optional."
},
{
  topic: "react",
  question: "What does lifting state up mean?",
  options: [
    "Moving state to parent component",
    "Increasing file size",
    "Adding animations",
    "Generating server code"
  ],
  correctIndex: 0,
  explanation: "State is moved higher to share between components."
},
{
  topic: "react",
  question: "Which method is used to render React app?",
  options: ["React.render()", "ReactDOM.create()", "ReactDOM.createRoot()", "React.mount()"],
  correctIndex: 2,
  explanation: "ReactDOM.createRoot() is used in React 18."
},
{
  topic: "react",
  question: "What is the default behavior of React components?",
  options: ["Mutable", "Pure function", "Async", "Blocking"],
  correctIndex: 1,
  explanation: "Most functional components behave like pure functions."
},
{
  topic: "react",
  question: "Which hook provides context value?",
  options: ["useState", "useContext", "useReducer", "useCache"],
  correctIndex: 1,
  explanation: "useContext consumes context values."
},
{
  topic: "react",
  question: "What is the purpose of keys in lists?",
  options: [
    "To style elements",
    "To uniquely identify list items",
    "To fetch APIs",
    "To create animations"
  ],
  correctIndex: 1,
  explanation: "Keys help React identify changed elements."
},
{
  topic: "react",
  question: "How do you conditionally render components?",
  options: ["Loops", "SQL queries", "Ternary operator", "API call"],
  correctIndex: 2,
  explanation: "Ternary operator is commonly used for conditional rendering."
},
// ----------------- DATABASE (20 questions) -----------------

{
  topic: "database",
  question: "What does SQL stand for?",
  options: ["Structured Query Language", "Simple Query Logic", "Sequential Query Link", "System Query Language"],
  correctIndex: 0,
  explanation: "SQL stands for Structured Query Language."
},
{
  topic: "database",
  question: "Which command is used to retrieve data?",
  options: ["GET", "SELECT", "READ", "FETCH"],
  correctIndex: 1,
  explanation: "SELECT retrieves data from a table."
},
{
  topic: "database",
  question: "Which database is NoSQL?",
  options: ["MySQL", "MongoDB", "PostgreSQL", "Oracle"],
  correctIndex: 1,
  explanation: "MongoDB is a document-based NoSQL database."
},
{
  topic: "database",
  question: "Which SQL clause filters rows?",
  options: ["WHERE", "GROUP BY", "HAVING", "ORDER"],
  correctIndex: 0,
  explanation: "WHERE filters rows based on condition."
},
{
  topic: "database",
  question: "Which SQL command adds new data?",
  options: ["ADD", "INSERT", "UPDATE", "PUT"],
  correctIndex: 1,
  explanation: "INSERT adds new rows."
},
{
  topic: "database",
  question: "What does CRUD stand for?",
  options: ["Copy, Run, Update, Delete", "Create, Read, Update, Delete", "Count, Render, Upload, Download", "None"],
  correctIndex: 1,
  explanation: "CRUD = Create, Read, Update, Delete."
},
{
  topic: "database",
  question: "Which SQL clause sorts data?",
  options: ["ORDER BY", "SORT", "ARRANGE", "GROUP"],
  correctIndex: 0,
  explanation: "ORDER BY sorts results."
},
{
  topic: "database",
  question: "What is a primary key?",
  options: [
    "A unique identifier for rows",
    "A sorting column",
    "A foreign key",
    "A backup key"
  ],
  correctIndex: 0,
  explanation: "Primary key uniquely identifies each row."
},
{
  topic: "database",
  question: "Which operation updates existing data?",
  options: ["INSERT", "ALTER", "UPDATE", "RENEW"],
  correctIndex: 2,
  explanation: "UPDATE modifies existing rows."
},
{
  topic: "database",
  question: "Which command permanently deletes a table?",
  options: ["DELETE", "DROP", "REMOVE", "CLEAR"],
  correctIndex: 1,
  explanation: "DROP removes table structure and data."
},
{
  topic: "database",
  question: "In MongoDB, which format is used to store documents?",
  options: ["BSON", "XML", "CSV", "YAML"],
  correctIndex: 0,
  explanation: "MongoDB uses BSON (Binary JSON)."
},
{
  topic: "database",
  question: "Which command removes all rows but keeps the structure?",
  options: ["DROP", "DELETE", "TRUNCATE", "REMOVE"],
  correctIndex: 2,
  explanation: "TRUNCATE removes data but not table structure."
},
{
  topic: "database",
  question: "What is a foreign key?",
  options: [
    "A duplicate key",
    "A key referencing another table",
    "A backup key",
    "A temporary key"
  ],
  correctIndex: 1,
  explanation: "Foreign key references primary key of another table."
},
{
  topic: "database",
  question: "What does ACID stand for?",
  options: [
    "Atomicity, Consistency, Isolation, Durability",
    "Access, Control, Integration, Datastore",
    "Active, Constant, Independent, Data",
    "Active, Constant, Isolation, Durability"
  ],
  correctIndex: 0,
  explanation: "ACID properties ensure reliability in transactions."
},
{
  topic: "database",
  question: "Which SQL function counts rows?",
  options: ["SUM()", "COUNT()", "NUMBER()", "TOTAL()"],
  correctIndex: 1,
  explanation: "COUNT() returns number of rows."
},
{
  topic: "database",
  question: "What is normalization?",
  options: [
    "Removing duplicate data",
    "Adding more tables",
    "Sorting data",
    "Encrypting data"
  ],
  correctIndex: 0,
  explanation: "Normalization removes redundancy."
},
{
  topic: "database",
  question: "MongoDB is?",
  options: ["Relational", "Document-oriented", "Column-based", "Graph-based"],
  correctIndex: 1,
  explanation: "MongoDB stores documents in collections."
},
{
  topic: "database",
  question: "What does JOIN do in SQL?",
  options: [
    "Combines rows from multiple tables",
    "Deletes data",
    "Sorts data",
    "Filters rows"
  ],
  correctIndex: 0,
  explanation: "JOIN combines related tables."
},
{
  topic: "database",
  question: "Which SQL keyword groups rows?",
  options: ["GROUP BY", "ORDER BY", "SORT BY", "AGGREGATE BY"],
  correctIndex: 0,
  explanation: "GROUP BY groups rows with same values."
},
{
  topic: "database",
  question: "Which MongoDB command inserts documents?",
  options: ["insertOne()", "add()", "insert()", "put()"],
  correctIndex: 0,
  explanation: "insertOne() inserts a document."
}




];
