
import { GoogleGenAI } from "@google/genai";
import { AspectRatio } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateBannerImage = async (
  description: string,
  url: string,
  aspectRatio: AspectRatio
): Promise<string> => {
  try {
    const prompt = `Create a visually stunning, high-resolution, professional banner ad image for the following product.
    The image should be clean, modern, and eye-catching, suitable for a digital advertising campaign.
    Do NOT include any text, logos, or call-to-action buttons in the image itself. The image should be a background or product showcase.

    Product Description: "${description}"
    Product URL: "${url}"
    
    The aesthetic should be professional and trustworthy.`;
    
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: aspectRatio,
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
      return `data:image/jpeg;base64,${base64ImageBytes}`;
    } else {
      throw new Error("No images were generated.");
    }
  } catch (error) {
    console.error("Error generating image with Gemini API:", error);
    if (error instanceof Error) {
        return Promise.reject(new Error(`Failed to generate ad image: ${error.message}`));
    }
    return Promise.reject(new Error("An unknown error occurred while generating the ad image."));
  }
};
