'use server';
/**
 * @fileOverview An AI agent that provides artistic project ideas and techniques
 * tailored to specific canvas characteristics.
 *
 * - artisticProjectIdeas - A function that generates artistic project ideas.
 * - ArtisticIdeasInput - The input type for the artisticProjectIdeas function.
 * - ArtisticIdeasOutput - The return type for the artisticProjectIdeas function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ArtisticIdeasInputSchema = z.object({
  productName: z.string().describe('The name of the canvas product.'),
  material: z.string().describe('The material of the canvas (e.g., Belgian linen, Cotton Duck).'),
  priming: z.string().optional().describe('The priming of the canvas (e.g., Triple Primed, Unprimed).'),
  size: z.string().optional().describe('The size of the canvas (e.g., 16x20", By the Roll).'),
  description: z.string().optional().describe('A brief description or category of the product (e.g., Heritage Series, Studio Grade).'),
});
export type ArtisticIdeasInput = z.infer<typeof ArtisticIdeasInputSchema>;

const ArtisticIdeasOutputSchema = z.object({
  ideas: z
    .array(z.string())
    .describe('A list of artistic project ideas or techniques tailored to the canvas.'),
});
export type ArtisticIdeasOutput = z.infer<typeof ArtisticIdeasOutputSchema>;

export async function artisticProjectIdeas(
  input: ArtisticIdeasInput
): Promise<ArtisticIdeasOutput> {
  return artisticIdeasFlow(input);
}

const artisticIdeasPrompt = ai.definePrompt({
  name: 'artisticIdeasPrompt',
  input: {schema: ArtisticIdeasInputSchema},
  output: {schema: ArtisticIdeasOutputSchema},
  prompt: `You are an expert art consultant specializing in traditional painting mediums and materials. Your role is to inspire serious artists by providing tailored artistic project ideas and techniques based on the specific characteristics of a canvas.

Consider the following canvas details:
Product Name: {{{productName}}}
Material: {{{material}}}
{{#if priming}}Priming: {{{priming}}}{{/if}}
{{#if size}}Size: {{{size}}}{{/if}}
{{#if description}}Description: {{{description}}}{{/if}}

Based on these characteristics, suggest 3-5 unique and inspiring artistic project ideas or techniques. Focus on how the material, priming, and size might influence the artistic approach, medium choice, or subject matter. Emphasize the creative potential and suitable applications for this specific canvas. Speak in an authoritative, warm, and artisanal brand voice, directly addressing professional painters, portraitists, galleries, and institutions.

For example, for a 'Belgian Linen Pro', 'Triple Primed', '16x20"' canvas, ideas might include: 'Classical portraiture demanding fine detail and smooth blending due to the tightly woven linen and ample gesso layers.' or 'Multi-layered glazing techniques where the subtle texture of the linen can add depth without interfering with luminosity.'
`,
});

const artisticIdeasFlow = ai.defineFlow(
  {
    name: 'artisticIdeasFlow',
    inputSchema: ArtisticIdeasInputSchema,
    outputSchema: ArtisticIdeasOutputSchema,
  },
  async input => {
    const {output} = await artisticIdeasPrompt(input);
    return output!;
  }
);
