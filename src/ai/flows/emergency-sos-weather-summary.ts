// src/ai/flows/emergency-sos-weather-summary.ts
'use server';
/**
 * @fileOverview This file defines a Genkit flow for sending an emergency SOS message with location and weather summary.
 *
 * It includes:
 * - `sendEmergencySosWithWeatherSummary`: Sends an SOS message with location and weather summary to emergency contacts.
 * - `EmergencySosWithWeatherSummaryInput`: Input type for the `sendEmergencySosWithWeatherSummary` function.
 * - `EmergencySosWithWeatherSummaryOutput`: Output type for the `sendEmergencySosWithWeatherSummary` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EmergencySosWithWeatherSummaryInputSchema = z.object({
  latitude: z.number().describe('The latitude of the hiker.'),
  longitude: z.number().describe('The longitude of the hiker.'),
  emergencyContacts: z.array(z.string()).describe('An array of emergency contact phone numbers.'),
});
export type EmergencySosWithWeatherSummaryInput = z.infer<typeof EmergencySosWithWeatherSummaryInputSchema>;

const EmergencySosWithWeatherSummaryOutputSchema = z.object({
  messageSent: z.boolean().describe('Whether the SOS message was successfully sent.'),
  messageDetails: z.string().describe('Details about the message sending process.'),
});
export type EmergencySosWithWeatherSummaryOutput = z.infer<typeof EmergencySosWithWeatherSummaryOutputSchema>;

export async function sendEmergencySosWithWeatherSummary(
  input: EmergencySosWithWeatherSummaryInput
): Promise<EmergencySosWithWeatherSummaryOutput> {
  return emergencySosWithWeatherSummaryFlow(input);
}

const weatherSummaryTool = ai.defineTool({
  name: 'getWeatherSummary',
  description: 'Retrieves a summary of the current weather conditions at a specific location.',
  inputSchema: z.object({
    latitude: z.number().describe('The latitude of the location.'),
    longitude: z.number().describe('The longitude of the location.'),
  }),
  outputSchema: z.string().describe('A summary of the current weather conditions.'),
},
async (input) => {
    // TODO: Implement the actual weather retrieval logic here.
    // This is a placeholder; replace with actual weather API call.
    console.log('Getting weather summary for location:', input);
    return `Placeholder Weather: Sunny, 25C, Wind 10km/h`;
  }
);

const prompt = ai.definePrompt({
  name: 'emergencySosWithWeatherSummaryPrompt',
  tools: [weatherSummaryTool],
  input: {schema: EmergencySosWithWeatherSummaryInputSchema},
  output: {schema: EmergencySosWithWeatherSummaryOutputSchema},
  prompt: `You are an emergency assistant. The user is in distress and needs to send an SOS message to their emergency contacts.

  The user's current location is:
  Latitude: {{latitude}}
  Longitude: {{longitude}}

  Use the getWeatherSummary tool to get the current weather conditions at the user's location. Include this in the SOS message.  

  Send an SOS message to the following emergency contacts: {{emergencyContacts}}

  The message should include the user's location (latitude and longitude) and the current weather conditions.

  Return whether the message was successfully sent and any relevant details.
  `,
});

const emergencySosWithWeatherSummaryFlow = ai.defineFlow(
  {
    name: 'emergencySosWithWeatherSummaryFlow',
    inputSchema: EmergencySosWithWeatherSummaryInputSchema,
    outputSchema: EmergencySosWithWeatherSummaryOutputSchema,
  },
  async input => {
    try {
      const {output} = await prompt(input);

      // TODO: Implement the actual message sending logic here.
      // This is a placeholder; replace with actual SMS/email sending.
      console.log('Sending SOS message with weather summary:', output);

      return {
        messageSent: true,
        messageDetails: 'SOS message sent successfully (placeholder).',
      };
    } catch (error: any) {
      console.error('Error sending SOS message:', error);
      return {
        messageSent: false,
        messageDetails: `Failed to send SOS message: ${error.message || 'Unknown error'}`,
      };
    }
  }
);
