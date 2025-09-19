
import { GoogleGenAI, Type } from "@google/genai";
import type { HashtagGenerationParams, GeminiHashtagResponse } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const schema = {
  type: Type.OBJECT,
  properties: {
    hashtags: {
      type: Type.ARRAY,
      description: 'An array of generated hashtag strings, each starting with # and in lowercase.',
      items: {
        type: Type.STRING,
      },
    },
  },
  required: ['hashtags'],
};


export const generateHashtags = async ({ text, count }: HashtagGenerationParams): Promise<GeminiHashtagResponse> => {
  const prompt = `
    Analyze the following text and generate exactly ${count} relevant and strategic hashtags for social media.

    Text: "${text}"

    Follow these rules strictly:
    1.  The output must be a JSON object matching the provided schema.
    2.  Generate exactly ${count} hashtags.
    3.  All hashtags must be in lowercase.
    4.  Hashtags must not contain accents or special characters other than the leading '#'.
    5.  Hashtags must not contain spaces.
    6.  The hashtags must be highly relevant to the core topics of the text.
    7.  Include a mix of:
        -   Direct keywords found in the text.
        -   Related concepts and synonyms (thematic hashtags).
        -   Indirect, niche terms that attract a specific target audience (audience-centric hashtags).
    8.  Avoid overly generic and banned hashtags (e.g., #love, #instagood, #followme) unless they are highly contextual and relevant to the provided text.
    9.  The goal is to maximize organic reach, discoverability, and engagement.
    `;
  
  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: schema,
            temperature: 0.7,
        },
    });

    const jsonString = response.text.trim();
    const parsedResponse = JSON.parse(jsonString) as GeminiHashtagResponse;

    if (!parsedResponse.hashtags || !Array.isArray(parsedResponse.hashtags)) {
        throw new Error("Invalid response format from API.");
    }
    
    return parsedResponse;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Could not generate hashtags from the Gemini API.");
  }
};
