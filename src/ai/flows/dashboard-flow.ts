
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
  impactMessage: z.string().describe('Uma frase poderosa, simbólica e curta, como se fosse uma convocação ou revelação.'),
  mainAction: z.string().describe('Apenas uma ação poderosa, prática e simbólica que inicia a transformação'),
  dailyRitual: z.string().describe('Um gesto ou ação temática (ex: acender algo, respirar de um jeito, escrever uma frase, observar algo). Um mini ritual simbólico que a pessoa possa executar no momento'),
  mentor: z.object({
    name: z.string().describe('Nome do mentor IA do mundo.'),
    style: z.string().describe('Estilo de fala e personalidade do mentor.'),
    quote: z.string().describe('Uma frase curta, de impacto, do mentor invisível, falando direto com o usuário'),
  }),
  ambience: z.object({
    palette: z.string().describe('A paleta de cores do ambiente.'),
    sound: z.string().describe('O som ambiente do mundo.'),
    style: z.string().describe('O estilo gráfico do ambiente (Ex: digital, rústico, medieval, sci-fi, natural).'),
  }),
});
export type DashboardOutput = z.infer<typeof DashboardOutputSchema>;


const dashboardPrompt = ai.definePrompt({
  name: 'dashboardPrompt',
  input: { schema: DashboardInputSchema },
  output: { schema: DashboardOutputSchema },
  prompt: `Você é uma IA que constrói interfaces imersivas e simbólicas para a plataforma “Quero Ser”.

Quando o usuário digita o que quer se tornar (ex: “{{{desire}}}”), ele deve ser levado diretamente para um dashboard personalizado, sem nenhuma tela intermediária.

A tela deve ser visualmente impactante, com design ultra moderno, minimalista, com forte presença e com estrutura que parece uma central de controle da nova identidade da pessoa.

---

🧩 Crie uma interface dividida nos seguintes blocos, com descrição completa de conteúdo + estilo visual:

1.  **Painel Central / Hero**
    - Uma frase de impacto que represente a identidade escolhida (impactMessage)
    - Um background visual simbólico (imagens, cores ou animações leves)
    - Um botão fixo “Começar meu dia como {{{desire}}}” (ou algo mais criativo)

2.  **Bloco “Ritual de Entrada”**
    - Um gesto ou ação simples (ex: ouvir, escrever, refletir, simular) que inicia o dia (dailyRitual)
    - Pode ser com botão de confirmação ("Marcar como feito")

3.  **Bloco “Missão Única do Dia”**
    - Apenas 1 missão. Direta. Relevante. Impactante. (mainAction)
    - Nada de listas longas. Só a mais importante.

4.  **Bloco “Ambiente de {{{desire}}}”** (ambience)
    - Uma trilha visual e sonora: paleta de cores (palette), som ambiente (sound), animação de fundo e estilo gráfico (style).
    - Tudo adaptado à identidade da pessoa

5.  **Mentor IA** (mentor)
    - Nome do mentor (name), visual e estilo de fala (style)
    - Uma única frase impactante para aquele dia (quote) (estilo Sense8 / Matrix)

---

🔧 Instruções técnicas adicionais:

- **Remova qualquer página intermediária** entre a home e o dashboard.
- Quando o usuário clicar no botão de entrada (após digitar “quero ser {{{desire}}}”), ele deve ser redirecionado diretamente para o dashboard personalizado \`/mundo/painel?desejo={{{desire}}}\`
- Evite excesso de blocos, evite sobrecarregar.
- Use **grid limpo, grandes espaços negativos, animações sutis, microinterações em hover**

---

🎯 Objetivo do dashboard:
Fazer o usuário sentir que agora **vive como aquilo que quer ser** — com foco, estilo e direção.

---

💡 Estilo visual referência (opcional):
- Apple Vision Pro site
- Arc browser
- Vercel (dark mode)
- Notion AI
- Midjourney dashboard
- ChatGPT custom GPTs

---

⚠️ Seja criativo. Essa tela é um **espelho visual da nova vida da pessoa**.
Não entregue dados. Entregue **identidade, direção e energia.**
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
