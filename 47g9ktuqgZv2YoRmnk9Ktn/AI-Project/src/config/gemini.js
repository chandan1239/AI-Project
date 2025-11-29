import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} from "@google/generative-ai";

const MODEL_NAME = "gemini-2.0-flash";
const API_KEY = "AIzaSyA2mapR-akxk-qbK6oUjaNzD0ywKIDHMhg";

async function runChat(prompt) {
  const genAI = new GoogleGenerativeAI(API_KEY);
  const model = genAI.getGenerativeModel({ model: MODEL_NAME });

  const generationConfig = {
    temperature: 0.6,
    topK: 1,
    topP: 1,
    maxOutputTokens: 2048,
  };

  const safetySettings = [
    {
      category: HarmCategory.HARM_CATEGORY_HARASSMENT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
  ];

  const chat = model.startChat({
    generationConfig,
    safetySettings,
    history: [],
  });

  // ⭐ Markdown + Short + Clean Formatting
  const formattedPrompt = `
You are an AI that replies ONLY in clean, structured Markdown.

Rules:
- Keep answers short and directly relevant.
- Use proper headings, bullets, spacing.
- Include code blocks where necessary.
- No long paragraphs, no unnecessary explanation.
- Format like a clean technical note.

User Query:
${prompt}
  `;

  // ⭐ Use the API format that works for your SDK
  const result = await chat.sendMessage(formattedPrompt);

  let output = result.response.text();

  // ⭐ Optional cleanup
  output = output
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]+$/gm, "");

  return output;
}

export default runChat;
