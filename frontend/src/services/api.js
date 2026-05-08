/**
 * ============================================================
 * 🌐 SERVIÇO DE API — CyberPass
 * ============================================================
 *
 * 📚 COMO O FRONTEND CONVERSA COM O BACKEND?
 *
 * O frontend usa a biblioteca AXIOS para fazer requisições HTTP.
 * Axios é uma alternativa mais poderosa ao fetch() nativo:
 * - Converte JSON automaticamente
 * - Tratamento de erros mais robusto
 * - Suporte a interceptors
 * - Funciona no navegador e Node.js
 *
 * O fluxo é:
 * 1. Usuário clica "Gerar Senha"
 * 2. React chama esta função com as opções
 * 3. Axios faz um POST HTTP para /api/password/generate
 * 4. O Vite Proxy redireciona para http://localhost:3001
 * 5. Express processa e retorna a senha em JSON
 * 6. Axios recebe a resposta e retorna para o React
 * 7. React atualiza a interface com a nova senha
 * ============================================================
 */

import axios from 'axios';

// Cria uma instância do Axios com configurações padrão
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,         // Timeout de 10 segundos
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Gera uma nova senha enviando as opções para o backend.
 *
 * @param {Object} options - Opções de geração da senha
 * @param {number} options.length - Comprimento da senha
 * @param {boolean} options.uppercase - Incluir maiúsculas
 * @param {boolean} options.lowercase - Incluir minúsculas
 * @param {boolean} options.numbers - Incluir números
 * @param {boolean} options.symbols - Incluir símbolos
 * @param {boolean} options.noRepeat - Sem caracteres repetidos
 * @returns {Promise<Object>} Resposta com senha e informações de força
 */
export async function generatePassword(options) {
  try {
    const response = await api.post('/password/generate', options);
    return response.data;
  } catch (error) {
    // Se o backend retornou um erro estruturado (ex: 400)
    if (error.response?.data) {
      return error.response.data;
    }

    // Se não conseguiu se conectar ao backend
    if (error.code === 'ECONNABORTED' || !error.response) {
      return {
        success: false,
        error: 'Não foi possível conectar ao servidor. Verifique se o backend está rodando.',
      };
    }

    return {
      success: false,
      error: 'Erro inesperado ao gerar senha.',
    };
  }
}
