/**
 * ============================================================
 * 📊 CALCULADOR DE FORÇA DA SENHA — CyberPass
 * ============================================================
 *
 * Calcula a força de uma senha baseado em múltiplos critérios:
 * 1. Comprimento da senha
 * 2. Diversidade de tipos de caracteres
 * 3. Entropia estimada
 * ============================================================
 */

const LEVELS = [
  { min: 0, label: 'Muito Fraca', color: '#ff3355', emoji: '💀' },
  { min: 20, label: 'Fraca', color: '#ff8800', emoji: '⚠️' },
  { min: 40, label: 'Razoável', color: '#ffee00', emoji: '🔓' },
  { min: 60, label: 'Forte', color: '#00ff88', emoji: '🔒' },
  { min: 80, label: 'Muito Forte', color: '#00f0ff', emoji: '🛡️' },
];

export function calculateStrength(password) {
  if (!password) {
    return { score: 0, level: 'Nenhuma', color: '#1e1e2e', emoji: '⏳', percentage: 0 };
  }

  let score = 0;

  // Pontuação por comprimento (máximo 30 pontos)
  score += Math.min(password.length * 2.5, 30);

  // Pontuação por tipos de caracteres (máximo 40 pontos)
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[^a-zA-Z0-9]/.test(password);

  const typesCount = [hasLower, hasUpper, hasNumber, hasSymbol].filter(Boolean).length;
  score += typesCount * 10;

  // Pontuação por entropia (máximo 30 pontos)
  let poolSize = 0;
  if (hasLower) poolSize += 26;
  if (hasUpper) poolSize += 26;
  if (hasNumber) poolSize += 10;
  if (hasSymbol) poolSize += 26;

  if (poolSize > 0) {
    const entropy = password.length * Math.log2(poolSize);
    score += Math.min(entropy / 4, 30);
  }

  // Penalidades
  // Caracteres repetidos consecutivos
  const repeats = password.match(/(.)\1{2,}/g);
  if (repeats) {
    score -= repeats.length * 5;
  }

  // Sequências comuns (abc, 123)
  const sequences = ['abcdefghijklmnopqrstuvwxyz', '0123456789', 'qwertyuiop', 'asdfghjkl'];
  for (const seq of sequences) {
    for (let i = 0; i < password.length - 2; i++) {
      const chunk = password.toLowerCase().slice(i, i + 3);
      if (seq.includes(chunk)) {
        score -= 5;
      }
    }
  }

  // Clamp score entre 0 e 100
  score = Math.max(0, Math.min(100, Math.round(score)));

  // Determina o nível
  let levelInfo = LEVELS[0];
  for (const level of LEVELS) {
    if (score >= level.min) {
      levelInfo = level;
    }
  }

  return {
    score,
    level: levelInfo.label,
    color: levelInfo.color,
    emoji: levelInfo.emoji,
    percentage: score,
  };
}
