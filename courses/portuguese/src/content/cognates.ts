// Words that transfer from English without explicit teaching. A CLOSED
// list: add an entry only when an English speaker would read the word
// correctly on first sight. Portugal spellings only (facto, receção,
// ótimo, autocarro is NOT a cognate). See docs/portuguese-brief.md.

export const cognates: string[] = [
  // -ção (from -tion)
  "informação", "situação", "estação", "nação", "atenção", "tradição",
  "organização", "educação", "direção", "solução", "opinião", "região",
  // -dade (from -ty)
  "cidade", "universidade", "possibilidade", "realidade", "qualidade",
  "oportunidade", "comunidade",
  // -vel, -al, -ente/-ante
  "possível", "impossível", "terrível", "horrível", "incrível",
  "normal", "natural", "nacional", "internacional", "local", "hospital", "animal", "total",
  "importante", "diferente", "presidente", "restaurante", "excelente", "inteligente", "elegante",
  // -ista, -ico
  "turista", "artista", "dentista", "jornalista",
  "música", "público", "fantástico", "prático", "económico", "político",
  // direct transfers
  "café", "chocolate", "táxi", "hotel", "banco", "parque", "piano", "rádio",
  "telefone", "problema", "sistema", "programa", "ideia", "família",
  "escola", "museu", "aeroporto", "televisão", "internet", "computador",
  "professor", "doutor", "médico",
];

// Inflected forms of the cognates above.
export const cognateForms: string[] = [
  "informações", "situações", "estações", "nações", "tradições", "regiões", "opiniões",
  "cidades", "universidades", "turistas", "artistas", "cafés", "hotéis", "bancos",
  "problemas", "ideias", "escolas", "museus", "professora", "professores", "médica",
  "importantes", "diferentes", "restaurantes", "possíveis", "normais", "nacionais",
];
