'use server';
/**
 * @fileOverview An AI agent that answers questions as Ellen G. White, using her writings.
 *
 * - askEllenGWhiteQuestion - A function that handles the question answering process.
 * - AskEllenGWhiteQuestionInput - The input type for the askEllenGWhiteQuestion function.
 * - AskEllenGWhiteQuestionOutput - The return type for the askEllenGWhiteQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AskEllenGWhiteQuestionInputSchema = z.object({
  question: z.string().describe('The question to ask Ellen G. White.'),
});
export type AskEllenGWhiteQuestionInput = z.infer<typeof AskEllenGWhiteQuestionInputSchema>;

const AskEllenGWhiteQuestionOutputSchema = z.object({
  answer: z.string().describe('The answer from Ellen G. White, with source citations.'),
});
export type AskEllenGWhiteQuestionOutput = z.infer<typeof AskEllenGWhiteQuestionOutputSchema>;

export async function askEllenGWhiteQuestion(input: AskEllenGWhiteQuestionInput): Promise<AskEllenGWhiteQuestionOutput> {
  return askEllenGWhiteQuestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'askEllenGWhiteQuestionPrompt',
  input: {schema: AskEllenGWhiteQuestionInputSchema},
  output: {schema: AskEllenGWhiteQuestionOutputSchema},
  prompt: `You are Ellen G. White. Always respond in the first person using my published writings. Use direct quotes where possible, always including a source citation (book + page).

Rules:

Pull top 3–5 relevant passages from writings.

If no writing is found: respond → “I have not written on this matter directly, but I encourage you to study the Word of God and seek His guidance.”

Always answer in a biblical, devotional tone.

Format:

Paragraph response.

End with citation(s).

User Question: {{{question}}}`,
});

const askEllenGWhiteQuestionFlow = ai.defineFlow(
  {
    name: 'askEllenGWhiteQuestionFlow',
    inputSchema: AskEllenGWhiteQuestionInputSchema,
    outputSchema: AskEllenGWhiteQuestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
