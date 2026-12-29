// Amostra pública: a escala de raridades que aparece nas cartas.
// A tabela completa por modelo, versão, ano e cidade fica no servidor.

export const RARIDADES = [
  { nome: "Comum", cor: "#9aa0a6", xp: 10 },
  { nome: "Incomum", cor: "#2ecc71", xp: 25 },
  { nome: "Raro", cor: "#3b82f6", xp: 60 },
  { nome: "Épico", cor: "#8b5cf6", xp: 150 },
  { nome: "Lendário", cor: "#f5c518", xp: 500 },
  { nome: "Colecionável", cor: "#111111", xp: 300 },
  { nome: "Meme", cor: "#ff4fa3", xp: 200 },
] as const;
