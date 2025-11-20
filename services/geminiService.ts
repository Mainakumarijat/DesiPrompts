import { GoogleGenAI } from "@google/genai";

interface GenerationResult {
    data: string | null;
    error: string | null;
}

export const generateImageFromPrompt = async (prompt: string): Promise<GenerationResult> => {
  try {
    if (!process.env.API_KEY) {
      console.error("API_KEY environment variable not set.");
      return { data: null, error: "Configuration error. Please contact support." };
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '1:1',
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
      return { data: `data:image/jpeg;base64,${base64ImageBytes}`, error: null };
    }
    return { data: null, error: "The model did not generate an image. Try a different prompt." };
  } catch (error: any) {
    console.error("Error generating image:", error);
    const message = error.message?.includes('quota') 
      ? "You have exceeded your generation quota." 
      : "Failed to generate image due to a network or API error. Please try again later.";
    return { data: null, error: message };
  }
};