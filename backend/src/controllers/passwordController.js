/**
 * ============================================================
 * 🎮 CONTROLLER DE SENHAS — CyberPass
 * ============================================================
 *
 * 📚 O QUE É UM CONTROLLER?
 * No padrão MVC, o Controller é a camada que:
 * 1. RECEBE a requisição HTTP
 * 2. EXTRAI os dados necessários (body, params, query)
 * 3. CHAMA o Service para processar
 * 4. ENVIA a resposta HTTP
 *
 * O Controller NÃO contém lógica de negócio — ele apenas
 * orquestra a comunicação entre HTTP e Service.
 * ============================================================
 */

import { generatePassword } from '../services/passwordService.js';

/**
 * Endpoint para gerar uma nova senha.
 * Recebe as opções no body da requisição POST.
 */
export function handleGeneratePassword(req, res) {
  try {
    const options = {
      length: req.body.length,
      uppercase: req.body.uppercase,
      lowercase: req.body.lowercase,
      numbers: req.body.numbers,
      symbols: req.body.symbols,
      noRepeat: req.body.noRepeat,
    };

    const result = generatePassword(options);

    if (!result.success) {
      return res.status(400).json(result);
    }

    /**
     * 📚 POR QUE NÃO ARMAZENAMOS A SENHA?
     * 
     * Armazenar senhas geradas seria um risco de segurança:
     * 1. Se o servidor for comprometido, todas as senhas vazam
     * 2. Logs de acesso poderiam expor as senhas
     * 3. O princípio de "mínimo privilégio" diz que devemos
     *    manter apenas os dados estritamente necessários
     * 
     * A senha é gerada, enviada ao cliente e ESQUECIDA pelo servidor.
     */
    return res.status(200).json(result);
  } catch (error) {
    console.error('Erro ao gerar senha:', error.message);
    return res.status(500).json({
      success: false,
      error: 'Erro interno do servidor ao gerar senha.',
    });
  }
}

/**
 * Endpoint de health check — verifica se o servidor está ativo.
 */
export function handleHealthCheck(req, res) {
  res.status(200).json({
    status: 'online',
    service: 'CyberPass API',
    timestamp: new Date().toISOString(),
  });
}
