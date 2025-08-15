import { GoogleGenerativeAI } from '@google/generative-ai';
import type { NextApiRequest, NextApiResponse } from 'next';

// TODO: Replace with your actual Gemini API key from environment variables
const apiKey = process.env.GEMINI_API_KEY as string; // Make sure to set this in your environment variables

// TODO: Replace with the actual Gemini model name you want to use (e.g., 'gemini-pro')
const modelName = 'gemini-pro';

const genAI = new GoogleGenerativeAI(apiKey);

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    try {
      const model = genAI.getGenerativeModel({ model: modelName });

      // TODO: Implement the actual Gemini API call here
      // Example:
      // const result = await model.generateContent(prompt);
      // const response = await result.response;
      // const text = response.text();

      // TODO: Replace with the actual response from the Gemini API
      const generatedText = `You asked Gemini: "${prompt}". (Replace with actual Gemini response)`;

      res.status(200).json({ text: generatedText });
    } catch (error) {
      console.error('Error calling Gemini API:', error);
      res.status(500).json({ error: 'Error generating text' });
    }
  } else {
    res.status(405).json({ error: 'Method Not Allowed' });
  }
}