
// const apikey = "AIzaSyAlHUQNYBziV0giAXdWzoQrh4TXNZqznc8"

// import { GoogleGenAI } from "@google/genai";

// const ai = new GoogleGenAI({ apiKey: "AIzaSyAlHUQNYBziV0giAXdWzoQrh4TXNZqznc8" });

// async function main(prompt) {
//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: prompt,
//   });
//   console.log(response.text);
// }

// export default main;
import { GoogleGenAI } from "@google/genai";

const apiKey = "AIzaSyAlHUQNYBziV0giAXdWzoQrh4TXNZqznc8";

const ai = new GoogleGenAI({ apiKey });

async function main(prompt) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    console.log(response.text)
    // ✅ return the text instead of just console.log
    return response.text;
  } catch (error) {
    console.error("AI Error:", error);
    return "Something went wrong.";
  }
}

// ✅ Export the function
export default main;
