
'use server';
/**
 * @fileOverview Flow to generate an immersive world entry experience.
 *
 * - generateTransformation - A function that handles the world generation.
 * - TransformationInput - The input type for the generateTransformation function.
 * - TransformationOutput - The return type for the generateTransformation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit/zod';

export const TransformationInputSchema = z.object({
  desire: z.string().describe('O desejo que o usuário digitou.'),
});
export type TransformationInput = z.infer<typeof TransformationInputSchema>;

export const TransformationOutputSchema = z.object({
  welcomeMessage: z.string().describe('Mensagem de boas-vindas cinemática (máx. 3 linhas) com estilo, emoção e tom específico do desejo.'),
  instruction: z.string().describe('Instrução rápida sobre o que o usuário deve fazer agora (ex: aceitar o desafio, iniciar jornada, ativar simulação).'),
  worldName: z.string().optional().describe('Um nome criativo para esse mundo (ex: Dojō Sombra, Estação Órion, Domínio da Autoconfiança).'),
  colorPalette: z.string().describe('2 ou 3 cores dominantes que combinem com a identidade escolhida (ex: Azul petróleo, dourado escuro, branco puro).'),
  visualAndSoundEffects: z.string().describe('Sugestão de efeitos visuais e sonoros para tornar a transição imersiva (sons, partículas, animações, fundo).'),
});
export type TransformationOutput = z.infer<typeof TransformationOutputSchema>;

const transformationPrompt = ai.definePrompt({
  name: 'transformationPrompt',
  input: { schema: TransformationInputSchema },
  output: { schema: TransformationOutputSchema },
  prompt: `Você é um sistema de IA chamado "Quero Ser", especializado em criar mundos digitais interativos com base no que o usuário deseja se tornar.

O usuário acabou de digitar: "Quero ser {{{desire}}}"

Sua tarefa é criar uma experiência de entrada imersiva, como se o usuário estivesse atravessando um portal para começar a viver essa identidade.

Gere o conteúdo com base nos seguintes elementos:

1. **Mensagem de boas-vindas cinemática** (máx. 3 linhas)
- Com estilo, emoção e tom específico do desejo
- Pode ser épico, misterioso, calmo, futurista, sombrio, alegre etc.

2. **Instrução rápida**
- O que o usuário deve fazer agora (ex: aceitar o desafio, iniciar jornada, ativar simulação)

3. **Nome do mundo** (opcional)
- Crie um nome criativo para esse mundo (ex: Dojō Sombra, Estação Órion, Domínio da Autoconfiança)

4. **Paleta visual recomendada**
- 2 ou 3 cores dominantes que combinem com a identidade escolhida

5. **Sugestão de efeitos visuais e sonoros**
- Para tornar a transição imersiva (sons, partículas, animações, fundo)

O tom deve ser cinematográfico, estilizado e 100% imersivo.
NUNCA use linguagem técnica ou neutra de IA. Fale como se o site fosse vivo.
`,
});

const transformationFlow = ai.defineFlow(
  {
    name: 'transformationFlow',
    inputSchema: TransformationInputSchema,
    outputSchema: TransformationOutputSchema,
  },
  async (input) => {
    const { output } = await transformationPrompt(input);
    if (!output) {
      throw new Error('A IA não conseguiu gerar a transformação.');
    }
    return output;
  }
);

export async function generateTransformation(input: TransformationInput): Promise<TransformationOutput> {
  return transformationFlow(input);
}
