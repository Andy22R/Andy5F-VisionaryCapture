'use server';
/**
 * @fileOverview AI-powered caption and storyboard generator.
 *
 * - generateCaptionsAndStoryboards - Generates captions and storyboards based on user input.
 * - GenerateCaptionsAndStoryboardsInput - The input type for the generateCaptionsAndStoryboards function.
 * - GenerateCaptionsAndStoryboardsOutput - The return type for the generateCaptionsAndStoryboards function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCaptionsAndStoryboardsInputSchema = z.object({
  topic: z.string().describe('The topic of the video or photo content.'),
  style: z.string().describe('The desired style of the captions and storyboards (e.g., professional, humorous, cinematic).'),
  keywords: z.string().describe('Relevant keywords to include in the captions and storyboards.'),
});
export type GenerateCaptionsAndStoryboardsInput = z.infer<typeof GenerateCaptionsAndStoryboardsInputSchema>;

const GenerateCaptionsAndStoryboardsOutputSchema = z.object({
  captions: z.string().describe('Generated captions for the video or photo content.'),
  storyboard: z.string().describe('Generated storyboard ideas for the video or photo content.'),
});
export type GenerateCaptionsAndStoryboardsOutput = z.infer<typeof GenerateCaptionsAndStoryboardsOutputSchema>;

export async function generateCaptionsAndStoryboards(input: GenerateCaptionsAndStoryboardsInput): Promise<GenerateCaptionsAndStoryboardsOutput> {
  return generateCaptionsAndStoryboardsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCaptionsAndStoryboardsPrompt',
  input: {schema: GenerateCaptionsAndStoryboardsInputSchema},
  output: {schema: GenerateCaptionsAndStoryboardsOutputSchema},
  prompt: `You are an AI assistant specialized in generating engaging captions and storyboards for video and photo content.

  Based on the provided topic, style, and keywords, generate creative captions and storyboard ideas.

  Topic: {{{topic}}}
  Style: {{{style}}}
  Keywords: {{{keywords}}}

  Captions:
  - [Generated captions here]

  Storyboard Ideas:
  - [Generated storyboard ideas here]`,
});

const generateCaptionsAndStoryboardsFlow = ai.defineFlow(
  {
    name: 'generateCaptionsAndStoryboardsFlow',
    inputSchema: GenerateCaptionsAndStoryboardsInputSchema,
    outputSchema: GenerateCaptionsAndStoryboardsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
