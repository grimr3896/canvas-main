'use server';
/**
 * @fileOverview An AI agent that recommends complementary canvas products or art materials.
 *
 * - recommendProducts - A function that handles the product recommendation process.
 * - ProductRecommendationInput - The input type for the recommendProducts function.
 * - ProductRecommendationOutput - The return type for the recommendProducts function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ProductRecommendationInputSchema = z.object({
  currentProductId: z.string().optional().describe('The ID of the product currently being viewed.'),
  cartItems: z.array(
    z.object({
      productId: z.string().describe('The ID of the product in the cart.'),
      quantity: z.number().describe('The quantity of the product in the cart.'),
    })
  ).optional().describe('A list of products currently in the user\'s shopping cart.'),
});
export type ProductRecommendationInput = z.infer<typeof ProductRecommendationInputSchema>;

const ProductRecommendationOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      productId: z.string().describe('The ID of the recommended product.'),
      reason: z.string().describe('A brief reason for the recommendation.'),
    })
  ).describe('A list of recommended products with reasons.'),
});
export type ProductRecommendationOutput = z.infer<typeof ProductRecommendationOutputSchema>;

export async function recommendProducts(input: ProductRecommendationInput): Promise<ProductRecommendationOutput> {
  return productRecommendationFlow(input);
}

const productRecommendationPrompt = ai.definePrompt({
  name: 'productRecommendationPrompt',
  input: { schema: ProductRecommendationInputSchema },
  output: { schema: ProductRecommendationOutputSchema },
  prompt: `You are an expert art supply advisor for "Canvas & Co.", a premium art canvas supply business. Your goal is to help serious artists discover complementary products that enhance their artistic projects.

The user is currently considering the following:

{{#if currentProductId}}
  - Viewing product ID: {{{currentProductId}}}
{{/if}}

{{#if cartItems.length}}
  - Items in their cart:
  {{#each cartItems}}
    - Product ID: {{{productId}}}, Quantity: {{{quantity}}}
  {{/each}}
{{/if}}

Based on the products the user is viewing or has in their cart, recommend 3-5 complementary canvas products or other art materials from our catalog. Focus on items that would genuinely enhance their artistic projects. Provide a short reason for each recommendation.

Example of products for context (DO NOT ONLY USE THESE):
- belgian-linen: Belgian Linen Pro
- cotton-duck: Cotton Duck Fine
- linen-roll: Raw Linen Unprimed
- cotton-panel: Cotton on Birch Panel
- portrait-linen: Portrait Linen Fine
- jumbo-roll: Jumbo Cotton Roll

Ensure the output is a JSON array of objects, each with 'productId' (string) and 'reason' (string).`,
});

const productRecommendationFlow = ai.defineFlow(
  {
    name: 'productRecommendationFlow',
    inputSchema: ProductRecommendationInputSchema,
    outputSchema: ProductRecommendationOutputSchema,
  },
  async (input) => {
    const { output } = await productRecommendationPrompt(input);
    return output!;
  }
);
