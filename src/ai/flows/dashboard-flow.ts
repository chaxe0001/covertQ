
'use server';
/**
 * @fileOverview Flow to generate the main dashboard content for a thematic world.
 *
 * - generateDashboard - A function that handles the dashboard content generation.
 * - DashboardInput - The input type for the generateDashboard function.
 * - DashboardOutput - The return type for the generateDashboard function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const DashboardInputSchema = z.object({
  desire: z.string().describe('O desejo que o usuário digitou.'),
});
export type DashboardInput = z.infer<typeof DashboardInputSchema>;

const DashboardOutputSchema = z.object({
  impactMessage: z.string().describe('Uma frase poderosa, simbólica e curta, como se fosse uma convocação ou revelação.'),
  mainAction: z.string().describe('Apenas uma ação poderosa, prática e simbólica que inicia a transformação'),
  dailyRitual: z.string().describe('Um gesto ou ação temática (ex: acender algo, respirar de um jeito, escrever uma frase, observar algo). Um mini ritual simbólico que a pessoa possa executar no momento'),
  mentorQuote: z.string().describe('Uma frase curta, de impacto, do mentor invisível, falando direto com o usuário'),
  ambience: z.string().describe('O cenário visual e sonoro que combine com esse momento de transformação'),
});
export type DashboardOutput = z.infer<typeof DashboardOutputSchema>;


const dashboardPrompt = ai.definePrompt({
  name: 'dashboardPrompt',
  input: { schema: DashboardInputSchema },
  output: { schema: DashboardOutputSchema },
  prompt: `Você é o sistema IA criador da plataforma “Quero Ser”.

O usuário disse que deseja se tornar: {{{desire}}}
Agora ele está entrando num espaço de transformação profunda.

Sua tarefa é gerar a primeira tela interativa desse mundo temático, com foco em emoção, impacto e clareza.
Nada de parecer painel de produtividade. Isso é um espaço sagrado de mudança de identidade.

A tela deve conter:

1.  **Mensagem de Entrada Impactante**
    *   Uma frase poderosa, simbólica e curta, como se fosse uma convocação ou revelação.

2.  **Bloco principal: “Hoje, você vai...”**
    *   Apenas uma **ação poderosa, prática e simbólica** que inicia a transformação
    *   Algo que a pessoa possa fazer agora — simples, mas profundo

3.  **Bloco visual: Ritual do dia**
    *   Um gesto ou ação temática (ex: acender algo, respirar de um jeito, escrever uma frase, observar algo)
    *   Crie um **mini ritual simbólico** que a pessoa possa executar no momento

4.  **Frase do Mentor**
    *   Uma frase curta, de impacto, do mentor invisível, falando direto com o usuário
    *   Em tom de guia, alma, espírito, mestre

5.  **Ambiente**
    *   Sugira o **cenário visual e sonoro** que combine com esse momento de transformação
    *   Ex: fundo com estrelas, floresta úmida, templo em chamas, cidade cyberpunk vazia, praia deserta etc.

Importante: fale com alma. Cada palavra deve provocar sensação de começo, de presença, de poder.
Esse não é um site. É um espelho do futuro que o usuário quer habitar.
`,
});

const dashboardFlow = ai.defineFlow(
  {
    name: 'dashboardFlow',
    inputSchema: DashboardInputSchema,
    outputSchema: DashboardOutputSchema,
  },
  async (input) => {
    const { output } = await dashboardPrompt(input);
    if (!output) {
      throw new Error('A IA não conseguiu gerar o conteúdo do dashboard.');
    }
    return output;
  }
);


export async function generateDashboard(input: DashboardInput): Promise<DashboardOutput> {
  return dashboardFlow(input);
}
