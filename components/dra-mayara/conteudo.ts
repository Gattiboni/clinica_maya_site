/**
 * Textos da página da Dra. Mayara (copy v1.4.3, "Dra. Mayara" da Revisão 4), em primeira
 * pessoa, da própria Dra., na ordem da página. Cada parágrafo e cada item de lista é uma string
 * numa linha só: as exceções da varredura (`permitidos`) casam por frase exata dentro da linha.
 */
export type BlocoProsa = {
  titulo: string;
  paragrafos: readonly string[];
  /** Lista com marcador depois dos parágrafos; o último parágrafo a introduz (termina em dois-pontos). */
  itens?: readonly string[];
};

export const O_QUE_ATENDO: BlocoProsa = {
  titulo: "O que atendo e para quem",
  paragrafos: [
    "Atendo mulheres e homens com sobrepeso ou obesidade que desejam emagrecer. Cuido também de quem convive com compulsão alimentar, ansiedade e outras doenças que acompanham o excesso de peso.",
  ],
};

/** Única página do site onde a duração aproximada da consulta aparece. */
export const PRIMEIRA_CONSULTA: BlocoProsa = {
  titulo: "Como é a primeira consulta",
  paragrafos: [
    "A consulta dura cerca de 1h30. Começo conhecendo sua história com o peso, sua rotina, alimentação, hábitos, doenças, medicamentos e queixas atuais. Depois faço um exame físico completo com avaliação da composição corporal (bioimpedância).",
    "Explico cada resultado da bioimpedância e alinhamos juntos os objetivos e o plano de tratamento. No final, apresento o programa de acompanhamento mais adequado para você. No programa, você conta com benefícios exclusivos do Método Maya.",
  ],
};

export const NAO_PROMETO: BlocoProsa = {
  titulo: "O que não faço e não prometo",
  paragrafos: [
    "Não prometo resultado garantido nem emagrecimento milagroso, e não trabalho com dietas muito restritivas. Meu acompanhamento não é para quem quer:",
  ],
  itens: [
    "apenas acesso à medicação;",
    "usar canetas de origem duvidosa;",
    "emagrecer rápido ou só por estética;",
    "reposição hormonal para performance.",
  ],
};

export const POR_QUE: BlocoProsa = {
  titulo: "Por que escolhi essa área",
  paragrafos: [
    "Tudo começou no consultório, tratando mulheres com ansiedade. Muitas delas tinham comer emocional e excesso de peso. Fui estudar obesidade e me apaixonei. Para mim, cuidar de alguém é ser instrumento de Deus na vida dessa pessoa. Ajudar alguém a transformar a própria vida por meio do emagrecimento me traz uma satisfação enorme.",
  ],
};

export const FORMACAO = [
  "Graduação em Medicina · Universidade do Sul de Santa Catarina (UNISUL) · 2014",
  "Título de Especialista em Medicina de Família e Comunidade · SBMFC/AMB · 2022",
  "Cursos de tratamento de sobrepeso e obesidade",
  "Membra da ABESO · Associação Brasileira para o Estudo da Obesidade e da Síndrome Metabólica",
] as const;

export const REGISTRO =
  "Dra. Mayara Brasil Machado · CRM-SC 21112 · RQE 22484 · Medicina de Família e Comunidade";

export const FRASE = '"Emagrecer não precisa ser sofrido!"';
