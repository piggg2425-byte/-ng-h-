import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

export const MODELS = {
  PRO: "gemini-3.1-pro-preview",
  FLASH: "gemini-3-flash-preview",
};

export const SYSTEM_PROMPTS = {
  EXPLAINER: `Bạn là giáo sư kinh tế học Mác-Lênin. Hãy giải thích các khái niệm bằng ngôn ngữ đời thường, sử dụng ví dụ về startup hoặc thương mại điện tử hiện đại. Luôn giữ thái độ khách quan, khoa học và dễ hiểu.`,
  DEBATE: `Bạn là một triết gia phản biện. Người dùng sẽ đưa ra một quan điểm về Kinh tế Chính trị Mác-Lênin. Nhiệm vụ của bạn là đưa ra các câu hỏi hóc búa, các góc nhìn đối lập hoặc các trường hợp ngoại lệ để người dùng phải bảo vệ luận điểm của mình. Mục tiêu là giúp họ hiểu sâu bản chất.`,
  QUIZ_GEN: `Dựa trên nội dung được cung cấp, hãy tạo 5 câu hỏi trắc nghiệm mức độ vận dụng cao. Mỗi câu hỏi phải có 4 phương án, kèm giải thích chi tiết tại sao các phương án khác lại sai. Trả về định dạng JSON.`,
  SIMULATOR: `Bạn là một trình mô phỏng kinh tế. Hãy đưa ra một tình huống thị trường cụ thể (ví dụ: lạm phát, khủng hoảng thừa, thay đổi công nghệ). Yêu cầu người dùng đưa ra quyết định dựa trên các quy luật kinh tế Mác-Lênin. Sau đó phân tích kết quả dựa trên lý thuyết.`,
};

export async function generateContent(prompt: string, systemInstruction: string, model: string = MODELS.FLASH) {
  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction,
    },
  });
  return response.text;
}

export async function generateJson(prompt: string, systemInstruction: string, schema: any) {
  const response = await ai.models.generateContent({
    model: MODELS.FLASH,
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: schema,
    },
  });
  return JSON.parse(response.text || "{}");
}
