'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized voice prompts.
 *
 * The flow uses AI to determine which voice prompt to display based on user activity and progress.
 * - generatePersonalizedVoicePrompt - A function that generates personalized voice prompts.
 * - PersonalizedVoicePromptInput - The input type for the generatePersonalizedVoicePrompt function.
 * - PersonalizedVoicePromptOutput - The return type for the generatePersonalizedVoicePrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedVoicePromptInputSchema = z.object({
  userActivity: z.string().describe('Description of the user activity.'),
  userProgress: z.number().describe('The user progress (0-100).'),
});
export type PersonalizedVoicePromptInput = z.infer<
  typeof PersonalizedVoicePromptInputSchema
>;

const PersonalizedVoicePromptOutputSchema = z.object({
  voicePrompt: z.string().describe('The personalized voice prompt to display.'),
});
export type PersonalizedVoicePromptOutput = z.infer<
  typeof PersonalizedVoicePromptOutputSchema
>;

export async function generatePersonalizedVoicePrompt(
  input: PersonalizedVoicePromptInput
): Promise<PersonalizedVoicePromptOutput> {
  return personalizedVoicePromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedVoicePromptPrompt',
  input: {schema: PersonalizedVoicePromptInputSchema},
  output: {schema: PersonalizedVoicePromptOutputSchema},
  prompt: `You are an AI assistant generating personalized voice prompts for the EcoImmerse application.
  Based on the user's activity and progress, generate a voice prompt to guide and encourage them.

  User Activity: {{{userActivity}}}
  User Progress: {{{userProgress}}}%

  Examples of voice prompts:
  - "Welcome back, Eco-Champion! Ready for your next challenge?"
  - "Great job! You're making a real difference. Keep going!"
  - "Say 'Start Challenge' to begin!"
  - "You're almost there! Just a few more steps to complete this level."
  - "Fantastic! You've unlocked a new achievement."
  - "New challenge available!"
  - "Time for another adventure!"

  Generate a prompt that is most appropriate for the current user state. Always return a prompt.
  Voice Prompt:`, // Ensure 'Voice Prompt:' is included for parsing
});

const personalizedVoicePromptFlow = ai.defineFlow(
  {
    name: 'personalizedVoicePromptFlow',
    inputSchema: PersonalizedVoicePromptInputSchema,
    outputSchema: PersonalizedVoicePromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
