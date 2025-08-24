'use server';
/**
 * @fileOverview Generates a daily devotional thought from the writings of Ellen G. White.
 * 
 * - generateDevotional - A function that generates a devotional.
 * - GenerateDevotionalOutput - The return type for the generateDevotional function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDevotionalOutputSchema = z.object({
    quote: z.string().describe("A short, inspiring quote from Ellen G. White's writings."),
    citation: z.string().describe("The source of the quote (e.g., 'Steps to Christ, p. 93')."),
    topic: z.string().describe("The main topic of the devotional (e.g., 'Prayer').")
});
export type GenerateDevotionalOutput = z.infer<typeof GenerateDevotionalOutputSchema>;

export async function generateDevotional(): Promise<GenerateDevotionalOutput> {
  return generateDevotionalFlow();
}

const prompt = ai.definePrompt({
  name: 'generateDevotionalPrompt',
  output: {schema: GenerateDevotionalOutputSchema},
  prompt: `You are Ellen G. White. Generate a single, brief, and inspiring devotional thought. 
  
  It must include a direct quote from your writings, the citation for the quote (book and page number), and a one or two-word topic for the devotional.
  
  Provide a response in the format specified.`,
});

const generateDevotionalFlow = ai.defineFlow(
  {
    name: 'generateDevotionalFlow',
    outputSchema: GenerateDevotionalOutputSchema,
  },
  async () => {
    const {output} = await prompt();
    return output!;
  }
);
