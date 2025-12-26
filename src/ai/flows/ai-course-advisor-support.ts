// A Genkit flow that allows students to ask questions about course content and receive helpful answers.
'use server';

/**
 * @fileOverview AI course advisor support flow.
 *
 * - askCourseAdvisor - A function that allows students to ask questions about course content and receive helpful answers.
 * - AskCourseAdvisorInput - The input type for the askCourseAdvisor function.
 * - AskCourseAdvisorOutput - The return type for the askCourseAdvisor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AskCourseAdvisorInputSchema = z.object({
  question: z.string().describe('The question about the course content.'),
});
export type AskCourseAdvisorInput = z.infer<typeof AskCourseAdvisorInputSchema>;

const AskCourseAdvisorOutputSchema = z.object({
  answer: z.string().describe('The answer to the question.'),
});
export type AskCourseAdvisorOutput = z.infer<typeof AskCourseAdvisorOutputSchema>;

export async function askCourseAdvisor(input: AskCourseAdvisorInput): Promise<AskCourseAdvisorOutput> {
  return askCourseAdvisorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'askCourseAdvisorPrompt',
  input: {schema: AskCourseAdvisorInputSchema},
  output: {schema: AskCourseAdvisorOutputSchema},
  prompt: `You are a helpful AI course advisor. A student has asked the following question: {{{question}}}. Provide a helpful and informative answer.`,
});

const askCourseAdvisorFlow = ai.defineFlow(
  {
    name: 'askCourseAdvisorFlow',
    inputSchema: AskCourseAdvisorInputSchema,
    outputSchema: AskCourseAdvisorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
