'use server';

import { askEllenGWhiteQuestion } from '@/ai/flows/generate-answer';
import { generateDevotional } from '@/ai/flows/generate-devotional';
import { summarizeTopic } from '@/ai/flows/summarize-topic';
import { z } from 'zod';

const questionSchema = z.object({
  question: z.string().min(1, 'Question cannot be empty.'),
});

const topicSchema = z.object({
  topic: z.string().min(1, 'Topic cannot be empty.'),
});

export async function handleAskQuestion(input: { question: string }) {
  try {
    const validatedInput = questionSchema.parse(input);
    const result = await askEllenGWhiteQuestion(validatedInput);
    return { success: true, data: result };
  } catch (error) {
    console.error('handleAskQuestion Error:', error);
    if (error instanceof z.ZodError) {
      return { success: false, error: error.errors.map((e) => e.message).join(' ') };
    }
    return { success: false, error: 'An error occurred while generating the answer.' };
  }
}

export async function handleSummarizeTopic(input: { topic: string }) {
  try {
    const validatedInput = topicSchema.parse(input);
    const result = await summarizeTopic(validatedInput);
    return { success: true, data: result };
  } catch (error) {
    console.error('handleSummarizeTopic Error:', error);
    if (error instanceof z.ZodError) {
      return { success: false, error: error.errors.map((e) => e.message).join(' ') };
    }
    return { success: false, error: 'An error occurred while summarizing the topic.' };
  }
}

export async function handleGenerateDevotional() {
    try {
      const result = await generateDevotional();
      return { success: true, data: result };
    } catch (error) {
      console.error('handleGenerateDevotional Error:', error);
      return { success: false, error: 'An error occurred while generating the devotional.' };
    }
  }
