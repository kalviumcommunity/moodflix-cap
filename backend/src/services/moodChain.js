import { ChatPromptTemplate } from '@langchain/core/prompts';
import { ChatGoogle } from '@langchain/google';
import { z } from 'zod';

const moodSchema = z.object({
  mood: z.enum([
    'happy',
    'sad',
    'excited',
    'relaxed',
    'romantic',
    'scared',
    'nostalgic',
    'adventurous',
    'thoughtful',
    'energetic'
  ]),
  reason: z.string()
});

let moodChain;

const getMoodChain = () => {
  if (!moodChain) {
    if (!process.env.GOOGLE_API_KEY) {
      throw new Error('GOOGLE_API_KEY must be configured to detect moods');
    }

    const model = new ChatGoogle({
      model: process.env.GEMINI_MODEL || 'gemini-3.8-flash',
      apiKey: process.env.GOOGLE_API_KEY
    });

    const prompt = ChatPromptTemplate.fromMessages([
      ['system', 'Identify the mood expressed in the user text. Choose the closest mood from the provided structured output schema and briefly explain why.'],
      ['human', '{text}']
    ]);

    moodChain = prompt.pipe(model.withStructuredOutput(moodSchema));
  }

  return moodChain;
};

export const detectMood = async (text) => getMoodChain().invoke({ text });
