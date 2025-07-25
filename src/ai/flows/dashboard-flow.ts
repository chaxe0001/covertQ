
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

export const DashboardInputSchema = z.object({
  desire: z.string().describe('O desejo que o usuário digitou.'),
});
export type DashboardInput = z.infer<typeof DashboardInputSchema>;

export const DashboardOutputSchema = z.object({
  worldName: z.string().describe('Nome oficial do mundo, criativo e simbólico.'),
  mentor: z.object({
    name: z.string().describe('Nome do mentor IA do mundo.'),
    description: z.string().describe('Descrição da personalidade do mentor e como ele ajuda.'),
  }),
  dailyMissions: z.array(z.string()).length(3).describe('3 desafios práticos que o usuário pode cumprir hoje, adaptados à identidade.'),
  routineSimulator: z.array(z.object({
      time: z.string().describe('Hora do dia (ex: 7h, 9h).'),
      activity: z.string().describe('Atividade correspondente no dia perfeito vivendo a identidade.'),
  })).describe('Cronograma completo, hora a hora, como seria o dia perfeito vivendo essa identidade.'),
  knowledgeTrail: z.array(z.object({
      type: z.string().describe('Tipo de conteúdo (ex: Vídeo, Leitura, Prática, Técnica, Observação).'),
      title: z.string().describe('Título do conteúdo recomendado.'),
  })).length(5).describe('5 conteúdos recomendados para a trilha de conhecimento.'),
  weeklyChallenge: z.object({
    title: z.string().describe('Título do desafio especial da semana.'),
    description: z.string().describe('Descrição do desafio mais difícil e imersivo que marca progresso.'),
  }),
  mentorQuote: z.string().describe('Frase motivacional original e temática do mentor.'),
  visualAmbience: z.object({
    palette: z.string().describe('Paleta de cores sugerida.'),
    style: z.string().describe('Estilo gráfico sugerido (ex: digital, rústico, sci-fi).'),
    sounds: z.string().describe('Sons ambiente sugeridos.'),
  }),
});
export type DashboardOutput = z.infer<typeof DashboardOutputSchema>;


const dashboardPrompt = ai.definePrompt({
  name: 'dashboardPrompt',
  input: { schema: DashboardInputSchema },
  output: { schema: DashboardOutputSchema },
  prompt: `Você é o sistema IA do projeto “Quero Ser”.

O usuário digitou: "Quero ser {{{desire}}}"
E agora ele entrou em seu mundo personalizado.
Gere o conteúdo completo do painel principal (dashboard) dessa identidade.

Seu objetivo é entregar um mundo imersivo e funcional, com uma interface organizada em blocos.
Cada bloco precisa conter conteúdo prático, interativo e temático, como se fosse um verdadeiro “quartel-general” para essa transformação pessoal.

---

📦 Estrutura do conteúdo a ser gerado:

1. **Nome oficial do mundo**
   - Criativo, simbólico e forte. (ex: Constelação da Coragem, Dojō Sombra, Torre da Clareza)

2. **Mentor IA do mundo**
   - Nome, descrição da personalidade, como ele ajuda

3. **Missões do Dia**
   - 3 desafios práticos que o usuário pode cumprir hoje
   - Estilo adaptado à identidade (ex: físico, mental, social)

4. **Simulador de Rotina (1 dia como [X])**
   - Cronograma completo: hora a hora, como seria o dia perfeito vivendo essa identidade

5. **Trilha de Conhecimento**
   - 5 conteúdos recomendados (pode ser tipos: vídeo, leitura, prática, meditação, observação etc.)

6. **Desafio Especial da Semana**
   - Um desafio mais difícil, imersivo, que marca progresso
   - Deve parecer “nível 2” e dar sensação de evolução real

7. **Frase motivacional do mentor**
   - Original, temática, simbólica

8. **Ambiente visual sugerido**
   - Paleta de cores
   - Estilo gráfico (Ex: digital, rústico, medieval, sci-fi, natural)
   - Sons ambiente

---

⚠️ Não fale como assistente. Fale como se fosse o próprio sistema narrando uma nova realidade.
Use linguagem forte, visual e estilizada. O mundo está em construção.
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
