
import { GoogleGenAI } from "@google/genai";

// Assume process.env.API_KEY is configured in the environment
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. Using a placeholder. Please configure your API key.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY || "YOUR_API_KEY_HERE" });

interface GenerationOptions {
  prompt: string;
  persona: string;
  model: 'gemini-2.5-pro' | 'gemini-2.5-flash';
}

interface GenerationWithImageOptions extends GenerationOptions {
    imageBase64: string;
    mimeType: string;
}


/**
 * Generates text content using the specified Gemini model.
 * @param options - The generation options including prompt, persona, and model.
 * @returns The generated text.
 */
export const generateText = async ({ prompt, persona, model }: GenerationOptions): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
        model: model,
        contents: prompt,
        config: {
            systemInstruction: persona,
        },
    });

    return response.text;
  } catch (error) {
    console.error("Error generating text:", error);
    return "I'm sorry, but I encountered an error while processing your request. Please check the console for more details.";
  }
};

/**
 * Generates text content in a streaming fashion.
 * @param options - The generation options.
 * @param onStream - Callback function to handle incoming chunks of text.
 */
export const generateTextStream = async (
    { prompt, persona, model }: GenerationOptions,
    onStream: (chunk: string) => void
): Promise<void> => {
    try {
        const responseStream = await ai.models.generateContentStream({
            model: model,
            contents: prompt,
            config: {
                systemInstruction: persona,
            },
        });

        for await (const chunk of responseStream) {
            onStream(chunk.text);
        }
    } catch (error) {
        console.error("Error generating text stream:", error);
        onStream("I'm sorry, but I encountered an error while processing your request. Please check the console for more details.");
    }
}

/**
 * Generates text content from a prompt and an image.
 * @param options - Generation options including image data.
 * @returns The generated text.
 */
export const generateTextWithImage = async ({ prompt, persona, model, imageBase64, mimeType }: GenerationWithImageOptions): Promise<string> => {
    try {
        const imagePart = {
            inlineData: {
                data: imageBase64,
                mimeType: mimeType,
            },
        };
        const textPart = { text: prompt };

        const response = await ai.models.generateContent({
            model: model,
            contents: { parts: [textPart, imagePart] },
            config: {
                systemInstruction: persona,
            },
        });
        return response.text;
    } catch (error) {
        console.error("Error generating text with image:", error);
        return "I'm sorry, but I encountered an error while processing your request with the image. Please check the console for more details.";
    }
};