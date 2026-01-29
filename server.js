const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static('public'));

// Predefined intents
const intents = [
  { patterns: ["hi", "hello", "hey"], response: "Hello! 👋 How can I help you today?" },
  { patterns: ["help", "what can you do", "how can you help"], response: "I can answer questions about courses, fees, admissions, and contact info." },
  { patterns: ["courses", "what courses", "list of courses", "available courses"], response: "We offer BCA, BSc, BE, MBA. Check our website for details." },
  { patterns: ["fees", "fee structure", "course fees", "tuition"], response: "The fee structure varies by course. Please check the admissions page for exact fees." },
  { patterns: ["admission", "apply", "application", "enroll"], response: "You can apply online through our admissions page." },
  { patterns: ["deadline", "last date", "admission deadline"], response: "The application deadline is 30th June 2026." },
  { patterns: ["contact", "email", "phone", "address"], response: "Contact us at support@college.com or +91-XXXXXXXXXX." },
  { patterns: ["location", "where", "campus"], response: "Our campus is located at ABC Street, Pune, India." },
  { patterns: ["events", "seminar", "workshop"], response: "We organize workshops and seminars every month. Check the events page for updates." },
  { patterns: ["placement", "job", "internship"], response: "Our placement cell assists students with internships and job opportunities." }
];

// Chat endpoint
app.post('/chat', (req, res) => {
  // Clean user input
  let userMsg = req.body.message.toLowerCase().trim();
  userMsg = userMsg.replace(/[^\w\s]/gi, ""); // remove punctuation

  let reply = "Sorry, I didn't understand. You can contact support@college.com for assistance.";

  // Find matching intent
  const matchedIntent = intents.find(intent =>
    intent.patterns.some(pattern => userMsg.includes(pattern))
  );

  if (matchedIntent) reply = matchedIntent.response;

  res.json({ reply });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
