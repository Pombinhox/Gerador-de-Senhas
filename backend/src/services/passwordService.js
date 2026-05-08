/**
 * ============================================================
 * 🔐 SERVIÇO DE GERAÇÃO DE SENHAS — CyberPass
 * ============================================================
 *
 * 📚 O QUE É UM SERVICE?
 * No padrão MVC (Model-View-Controller), o Service é a camada
 * que contém a LÓGICA DE NEGÓCIO. Ele não sabe nada sobre HTTP,
 * requisições ou respostas — apenas processa dados.
 *
 * Isso permite:
 * - Reutilizar a lógica em diferentes contextos
 * - Testar a lógica isoladamente
 * - Manter o controller limpo
 *
 * 📚 GERAÇÃO ALEATÓRIA SEGURA
 * ⚠️ NUNCA use Math.random() para gerar senhas!
 * Math.random() usa um PRNG (Pseudo-Random Number Generator)
 * que é PREVISÍVEL. Um atacante pode descobrir o padrão.
 *
 * ✅ Usamos crypto.randomBytes() do Node.js, que usa o
 * CSPRNG (Cryptographically Secure PRNG) do sistema operacional.
 * Isso garante que os números são VERDADEIRAMENTE aleatórios
 * e impossíveis de prever.
 * ============================================================
 */

import crypto from 'crypto';

// Conjuntos de caracteres disponíveis
const CHAR_SETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?',
};

/**
 * Gera uma senha segura com as opções especificadas.
 *
 * @param {Object} options - Opções de geração
 * @param {number} options.length - Comprimento da senha (4-128)
 * @param {boolean} options.uppercase - Incluir letras maiúsculas
 * @param {boolean} options.lowercase - Incluir letras minúsculas
 * @param {boolean} options.numbers - Incluir números
 * @param {boolean} options.symbols - Incluir símbolos especiais
 * @param {boolean} options.noRepeat - Evitar caracteres repetidos
 * @returns {Object} Objeto com a senha e informações de força
 */
export function generatePassword(options) {
  const {
    length = 16,
    uppercase = true,
    lowercase = true,
    numbers = true,
    symbols = false,
    noRepeat = false,
  } = options;

  // Validação do comprimento
  const safeLength = Math.min(Math.max(parseInt(length) || 16, 4), 128);

  // Monta o pool de caracteres baseado nas opções selecionadas
  let charPool = '';
  if (uppercase) charPool += CHAR_SETS.uppercase;
  if (lowercase) charPool += CHAR_SETS.lowercase;
  if (numbers) charPool += CHAR_SETS.numbers;
  if (symbols) charPool += CHAR_SETS.symbols;

  // Se nenhuma opção foi selecionada, usa letras minúsculas como padrão
  if (charPool.length === 0) {
    charPool = CHAR_SETS.lowercase;
  }

  // Se noRepeat está ativado, verifica se é possível gerar a senha
  if (noRepeat && safeLength > charPool.length) {
    return {
      success: false,
      error: `Sem repetição, o máximo é ${charPool.length} caracteres com as opções selecionadas.`,
    };
  }

  // Gera a senha caractere por caractere
  let password = '';
  const usedChars = new Set();

  for (let i = 0; i < safeLength; i++) {
    let availableChars = charPool;

    // Se noRepeat, remove caracteres já usados
    if (noRepeat) {
      availableChars = charPool
        .split('')
        .filter((c) => !usedChars.has(c))
        .join('');
    }

    /**
     * 📚 COMO crypto.randomBytes() FUNCIONA:
     *
     * 1. Pedimos ao SO um número aleatório seguro (4 bytes = 32 bits)
     * 2. Convertemos para um inteiro sem sinal (0 a 4.294.967.295)
     * 3. Usamos módulo (%) para mapear ao range dos caracteres
     *
     * ⚠️ NOTA SOBRE VIÉS (BIAS):
     * Usar módulo pode criar um viés sutil quando o range
     * não divide uniformemente 2^32. Para senhas, esse viés
     * é negligível, mas em criptografia séria usaríamos
     * "rejection sampling" para eliminar completamente o viés.
     */
    const randomByte = crypto.randomBytes(4).readUInt32BE(0);
    const index = randomByte % availableChars.length;
    const char = availableChars[index];

    password += char;
    if (noRepeat) usedChars.add(char);
  }

  // Garante que a senha contém pelo menos 1 de cada tipo selecionado
  // (para senhas com length >= número de tipos selecionados)
  const selectedTypes = [];
  if (uppercase) selectedTypes.push(CHAR_SETS.uppercase);
  if (lowercase) selectedTypes.push(CHAR_SETS.lowercase);
  if (numbers) selectedTypes.push(CHAR_SETS.numbers);
  if (symbols) selectedTypes.push(CHAR_SETS.symbols);

  if (safeLength >= selectedTypes.length && selectedTypes.length > 1) {
    const passwordArray = password.split('');

    for (let i = 0; i < selectedTypes.length; i++) {
      const typeChars = selectedTypes[i];
      const hasType = passwordArray.some((c) => typeChars.includes(c));

      if (!hasType) {
        // Substitui um caractere aleatório por um do tipo faltante
        const rndPos = crypto.randomBytes(4).readUInt32BE(0) % safeLength;
        const rndChar =
          typeChars[crypto.randomBytes(4).readUInt32BE(0) % typeChars.length];
        passwordArray[rndPos] = rndChar;
      }
    }

    password = passwordArray.join('');
  }

  // Calcula a força da senha
  const strength = calculateStrength(password, charPool.length);

  return {
    success: true,
    password,
    strength,
  };
}

/**
 * 📚 CÁLCULO DE ENTROPIA
 *
 * Entropia mede a "imprevisibilidade" de uma senha em bits.
 * Fórmula: E = L × log2(R)
 * - L = comprimento da senha
 * - R = tamanho do pool de caracteres
 *
 * Quanto mais bits de entropia, mais segura a senha:
 * - < 28 bits: Muito fraca (quebrável em segundos)
 * - 28-35 bits: Fraca (quebrável em minutos/horas)
 * - 36-59 bits: Razoável (quebrável em dias/semanas)
 * - 60-127 bits: Forte (quebrável em anos)
 * - 128+ bits: Muito forte (praticamente impossível)
 */
function calculateStrength(password, poolSize) {
  const length = password.length;
  const entropy = length * Math.log2(poolSize);

  let score, level;

  if (entropy < 28) {
    score = 1;
    level = 'Muito Fraca';
  } else if (entropy < 36) {
    score = 2;
    level = 'Fraca';
  } else if (entropy < 60) {
    score = 3;
    level = 'Razoável';
  } else if (entropy < 128) {
    score = 4;
    level = 'Forte';
  } else {
    score = 5;
    level = 'Muito Forte';
  }

  return {
    score,
    level,
    entropy: Math.round(entropy * 10) / 10,
  };
}
