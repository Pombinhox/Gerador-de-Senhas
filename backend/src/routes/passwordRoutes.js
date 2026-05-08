/**
 * ============================================================
 * 🛣️ ROTAS DA API — CyberPass
 * ============================================================
 *
 * 📚 O QUE SÃO ROTAS?
 * Rotas definem os ENDPOINTS da API — os URLs que o frontend
 * pode acessar. Cada rota tem:
 * - Um MÉTODO HTTP (GET, POST, PUT, DELETE)
 * - Um CAMINHO (ex: /generate)
 * - Um HANDLER (função que processa a requisição)
 *
 * 📚 O QUE É UMA API?
 * API (Application Programming Interface) é um "contrato"
 * entre o frontend e o backend. Define:
 * - Quais URLs estão disponíveis
 * - Que dados enviar em cada requisição
 * - Que resposta esperar
 *
 * É como um menu de restaurante: lista o que está disponível
 * e como pedir cada prato (endpoint).
 * ============================================================
 */

import { Router } from 'express';
import {
  handleGeneratePassword,
  handleHealthCheck,
} from '../controllers/passwordController.js';

const router = Router();

/**
 * POST /api/password/generate
 * Gera uma nova senha com as opções especificadas.
 * 
 * 📚 POR QUE POST E NÃO GET?
 * Usamos POST porque estamos ENVIANDO dados (opções) no body.
 * GET é para BUSCAR dados e não deveria ter body.
 * Além disso, a senha gerada não deve aparecer na URL
 * (que ficaria em logs e histórico do navegador).
 */
router.post('/generate', handleGeneratePassword);

/**
 * GET /api/password/health
 * Verifica se o servidor está ativo e respondendo.
 * Útil para monitoramento e load balancers.
 */
router.get('/health', handleHealthCheck);

export default router;
