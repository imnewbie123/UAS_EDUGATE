'use server';
/**
 * @fileOverview Provides personalized course recommendations based on student's academic history, interests, and career goals.
 *
 * @remarks
 * This flow uses a Genkit prompt to generate course recommendations.
 *
 * @public
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AICourseAdvisorRecommendationsInputSchema = z.object({
  academicHistory: z.string().describe('The student\'s academic history.'),
  interests: z.string().describe('The student\'s interests.'),
  careerGoals: z.string().describe('The student\'s career goals.'),
});
export type AICourseAdvisorRecommendationsInput = z.infer<
  typeof AICourseAdvisorRecommendationsInputSchema
>;

const AICourseAdvisorRecommendationsOutputSchema = z.object({
  courseRecommendations: z
    .string()
    .describe('Personalized course recommendations for the student.'),
});
export type AICourseAdvisorRecommendationsOutput = z.infer<
  typeof AICourseAdvisorRecommendationsOutputSchema
>;

export async function getAICourseAdvisorRecommendations(
  input: AICourseAdvisorRecommendationsInput
): Promise<AICourseAdvisorRecommendationsOutput> {
  return aiCourseAdvisorRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiCourseAdvisorRecommendationsPrompt',
  input: {schema: AICourseAdvisorRecommendationsInputSchema},
  output: {schema: AICourseAdvisorRecommendationsOutputSchema},
  prompt: `You are an AI course advisor. Provide personalized course recommendations based on the student's information.

Student Academic History: {{{academicHistory}}}
Student Interests: {{{interests}}}
Student Career Goals: {{{careerGoals}}}

Course Recommendations:`,
});

const aiCourseAdvisorRecommendationsFlow = ai.defineFlow(
  {
    name: 'aiCourseAdvisorRecommendationsFlow',
    inputSchema: AICourseAdvisorRecommendationsInputSchema,
    outputSchema: AICourseAdvisorRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
