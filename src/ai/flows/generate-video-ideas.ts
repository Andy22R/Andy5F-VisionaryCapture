'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating video ideas.
 *
 * The flow takes a description of the desired video as input and returns a list of video ideas.
 *
 * @Exported Members:
 *   - `generateVideoIdeas`: A function that triggers the video idea generation flow.
 *   - `GenerateVideoIdeasInput`: The input type for the `generateVideoIdeas` function.
 *   - `GenerateVideoIdeasOutput`: The output type for the `generateVideoIdeas` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateVideoIdeasInputSchema = z.object({
  videoDescription: z
    .string()
    .describe('A description of the desired video, including topic, style, and target audience.'),
});
export type GenerateVideoIdeasInput = z.infer<typeof GenerateVideoIdeasInputSchema>;

const GenerateVideoIdeasOutputSchema = z.object({
  videoIdeas: z.array(z.string()).describe('A list of video ideas based on the description.'),
});
export type GenerateVideoIdeasOutput = z.infer<typeof GenerateVideoIdeasOutputSchema>;

export async function generateVideoIdeas(input: GenerateVideoIdeasInput): Promise<GenerateVideoIdeasOutput> {
  return generateVideoIdeasFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateVideoIdeasPrompt',
  input: {schema: GenerateVideoIdeasInputSchema},
  output: {schema: GenerateVideoIdeasOutputSchema},
  prompt: `You are a creative video idea generator. Based on the provided description, generate a list of video ideas.\n\nDescription: {{{videoDescription}}}\n\nVideo Ideas:`
});

const generateVideoIdeasFlow = ai.defineFlow(
  {
    name: 'generateVideoIdeasFlow',
    inputSchema: GenerateVideoIdeasInputSchema,
    outputSchema: GenerateVideoIdeasOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
