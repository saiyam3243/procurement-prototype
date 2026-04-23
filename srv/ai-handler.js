const { GoogleGenerativeAI } = require("@google/generative-ai");
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const SYSTEM = `You are a procurement assistant. Extract intent from the user's message.
Respond only with JSON: { "intent": "create_pr|list_prs|vendor_lookup|general", "data": {} }
For create_pr, fill data with: { title, vendor, amount, urgency, items: [{name, qty, unitPrice}] }`;

async function extractIntent(userMessage) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });
  const result = await model.generateContent(SYSTEM + "\n\nUser: " + userMessage);
  const text = result.response.text().replace(/```json|```/g, "").trim();
  return JSON.parse(text);
}

module.exports = { extractIntent };