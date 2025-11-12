import { GoogleGenAI, Type } from "@google/genai";
import { SentimentResult, Sentiment } from '../types';

// FIX: Initialize GoogleGenAI with API_KEY from environment variables as per guidelines.
// Removed fallback and warning.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const sentimentSchema = {
  type: Type.OBJECT,
  properties: {
    text: { type: Type.STRING, description: 'The original text being analyzed.' },
    sentiment: {
      type: Type.STRING,
      enum: [Sentiment.Positive, Sentiment.Negative, Sentiment.Neutral],
      description: 'The overall sentiment of the text.'
    },
    confidence: {
      type: Type.NUMBER,
      description: 'A score from 0.0 to 1.0 indicating the confidence in the sentiment prediction.'
    },
    keywords: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'A list of keywords that most influence the sentiment.'
    },
    explanation: {
        type: Type.STRING,
        description: 'A brief, one-sentence explanation for why this sentiment was chosen, referencing the keywords.',
    }
  },
  required: ['text', 'sentiment', 'confidence', 'keywords', 'explanation'],
};

const batchResponseSchema = {
  type: Type.ARRAY,
  items: sentimentSchema,
};


const singleImageResponseSchema = {
  type: Type.OBJECT,
  properties: {
    ...sentimentSchema.properties,
    text: { type: Type.STRING, description: 'A brief, one-sentence description of the image content.' },
    keywords: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'A list of key visual elements that most influence the sentiment.'
    },
  },
  required: ['text', 'sentiment', 'confidence', 'keywords', 'explanation'],
}

const handleApiError = (error: unknown): never => {
    console.error("Error with Gemini API:", error);
    let userFriendlyMessage = "An unexpected error occurred with the Gemini API. Please try again later.";
    if (error instanceof Error) {
        if (error.message.includes('API key not valid')) {
            userFriendlyMessage = "Your API key is not valid. Please ensure it is set up correctly.";
        } else if (error.message.includes('429')) { // Quota exceeded
            userFriendlyMessage = "You have exceeded your API request quota. Please wait and try again later.";
        } else if (error.message.includes('SAFETY')) { // Content blocked
             userFriendlyMessage = "The request was blocked due to the API's safety settings. Please modify your input.";
        } else if (error.message.includes('fetch failed')) {
            userFriendlyMessage = "A network error occurred. Please check your connection and try again.";
        } else {
            // Forward other specific error messages from within the service
            userFriendlyMessage = error.message;
        }
    }
    throw new Error(userFriendlyMessage);
}

// Validation function to check if an object conforms to the SentimentResult structure
const isSentimentResult = (item: any): item is SentimentResult => {
    return (
        typeof item.text === 'string' &&
        Object.values(Sentiment).includes(item.sentiment) &&
        typeof item.confidence === 'number' &&
        Array.isArray(item.keywords) &&
        typeof item.explanation === 'string'
    );
};


export const analyzeSentimentBatch = async (texts: string[]): Promise<SentimentResult[]> => {
    try {
        const prompt = `
            Analyze the sentiment for each of the following text entries. For each entry, provide:
            1. The original text.
            2. The sentiment (must be one of: "Positive", "Negative", or "Neutral").
            3. A confidence score between 0.0 and 1.0.
            4. A list of keywords that drive the sentiment.
            5. A brief, one-sentence explanation for the sentiment, referencing the keywords.

            Here are the texts:
            ---
            ${texts.map(t => `- "${t}"`).join('\n')}
            ---
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: batchResponseSchema,
            },
        });

        let parsedResults: any;
        try {
            const jsonString = response.text;
            parsedResults = JSON.parse(jsonString);
        } catch (parseError) {
             console.error("Failed to parse Gemini API response:", parseError, "Raw response:", response.text);
             throw new Error("The model returned a response in an invalid format. Please try again.");
        }
        
        // Post-parsing validation
        if (!Array.isArray(parsedResults) || !parsedResults.every(isSentimentResult)) {
            console.error("API response does not match the expected schema:", parsedResults);
            throw new Error("The model's response was malformed or incomplete. Please check your input or try again.");
        }

        return parsedResults;

    } catch (error) {
        handleApiError(error);
    }
};


export const analyzeImageSentiment = async (
  image: { data: string; mimeType: string },
  contextText: string,
): Promise<SentimentResult[]> => {
  try {
    const textPart = { text: `
      Analyze the sentiment of this image. ${contextText ? `Consider this additional context provided by the user: "${contextText}".` : ''}
      Your task is to return a single JSON object with the following properties:
      1. "text": A brief, one-sentence description of the image content.
      2. "sentiment": The overall sentiment (must be "Positive", "Negative", or "Neutral").
      3. "confidence": A confidence score between 0.0 and 1.0 for your prediction.
      4. "keywords": A list of key visual elements or concepts in the image that drive the sentiment.
      5. "explanation": A brief, one-sentence explanation for the sentiment classification based on the visual elements.
    `};

    const imagePart = {
      inlineData: {
        data: image.data,
        mimeType: image.mimeType,
      },
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: "application/json",
        responseSchema: singleImageResponseSchema,
      },
    });

    let parsedResult: any;
    try {
        const jsonString = response.text;
        parsedResult = JSON.parse(jsonString);
    } catch (parseError) {
        console.error("Failed to parse Gemini API image response:", parseError, "Raw response:", response.text);
        throw new Error("The model returned a response for the image in an invalid format. Please try again.");
    }

    // Post-parsing validation for single image result
    if (!isSentimentResult(parsedResult)) {
        console.error("API image response does not match the expected schema:", parsedResult);
        throw new Error("The model's response for the image was malformed or incomplete. Please try again.");
    }
    
    return [parsedResult];

  } catch (error) {
    handleApiError(error);
  }
};