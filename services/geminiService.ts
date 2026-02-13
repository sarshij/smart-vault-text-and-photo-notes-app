import { GoogleGenAI, Modality } from "@google/genai";
import type { GenerateContentResponse } from "@google/genai";

/**
 * AI service is optional - only initialize if API key is provided.
 * The app works perfectly without it; AI features are just disabled.
 */
const apiKey = typeof process !== 'undefined' && process.env?.API_KEY ? process.env.API_KEY : '';
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const isAiAvailable = !!ai;

export interface EditImageResult {
    editedImage?: {
        base64: string;
        mimeType: string;
    };
    editedText?: string;
}

export const editImageWithNanoBanana = async (
  base64ImageData: string,
  mimeType: string,
  prompt: string
): Promise<EditImageResult> => {
  if (!ai) {
    throw new Error("AI features are not available. Please set GEMINI_API_KEY in your .env file.");
  }
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64ImageData,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    const result: EditImageResult = {};

    if (response.candidates && response.candidates.length > 0) {
      for (const part of response.candidates[0].content.parts) {
        if (part.text) {
          result.editedText = part.text;
        } else if (part.inlineData) {
          result.editedImage = {
            base64: part.inlineData.data,
            mimeType: part.inlineData.mimeType,
          };
        }
      }
    }

    if (!result.editedImage) {
        throw new Error("AI did not return an edited image.");
    }

    return result;
  } catch (error) {
    console.error("Error editing image with Gemini API:", error);
    throw new Error("Failed to edit image. Please check the console for details.");
  }
};
