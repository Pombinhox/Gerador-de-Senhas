/**
 * ============================================================
 * 🚀 SERVIDOR EXPRESS — CyberPass
 * ============================================================
 *
 * 📚 O QUE É O EXPRESS?
 * Express é um framework minimalista para Node.js que facilita
 * a criação de servidores HTTP e APIs REST.
 *
 * Sem Express, precisaríamos usar o módulo 'http' nativo do
 * Node.js e fazer todo o parsing de requisições manualmente.
 * Express abstrai isso e oferece:
 * - Sistema de rotas
 * - Middleware
 * - Parsing automático de JSON
 * - Tratamento de erros
 *
 * 📚 COMO O FRONTEND CONVERSA COM O BACKEND?
 * 1. O frontend (React) roda no navegador do usuário (porta 5173)
 * 2. O backend (Express) roda no servidor (porta 3001)
 * 3. O frontend faz requisições HTTP (POST, GET) para o backend
 * 4. O backend processa e retorna dados em formato JSON
 * 5. O frontend recebe o JSON e atualiza a interface
 *
 * É como pedir comida por delivery:
 * - Frontend = cliente fazendo o pedido (requisição)
 * - Backend = cozinha preparando (processamento)
 * - JSON = a comida entregue (resposta)
 * ============================================================
 */

import express from 'express';
import { helmetMiddleware, corsMiddleware, rateLimiter } from './src/middleware/security.js';
import passwordRoutes from './src/routes/passwordRoutes.js';

const app = express();
const PORT = process.env.PORT || 3001;

// ==================== MIDDLEWARES ====================

// 🛡️ Segurança: Headers HTTP seguros
app.use(helmetMiddleware);

// 🌐 CORS: Permite frontend acessar o backend
app.use(corsMiddleware);

// ⏱️ Rate Limiting: Previne abuso
app.use(rateLimiter);

// 📦 Body Parser: Converte o body das requisições para JSON
// Sem isso, req.body seria undefined
app.use(express.json());

// ==================== ROTAS ====================

// Monta as rotas de senha no prefixo /api/password
app.use('/api/password', passwordRoutes);

// Rota raiz — útil para verificar se o servidor está no ar
app.get('/', (req, res) => {
  res.json({
    name: 'CyberPass API',
    version: '1.0.0',
    endpoints: {
      generatePassword: 'POST /api/password/generate',
      healthCheck: 'GET /api/password/health',
    },
  });
});

// ==================== TRATAMENTO DE ERROS ====================

// 404 — Rota não encontrada
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: `Rota ${req.method} ${req.path} não encontrada.`,
  });
});

// 500 — Erro interno genérico
app.use((err, req, res, next) => {
  console.error('Erro interno:', err.stack);
  res.status(500).json({
    success: false,
    error: 'Erro interno do servidor.',
  });
});

// ==================== INICIALIZAÇÃO ====================

app.listen(PORT, () => {
  console.log(`
  ╔══════════════════════════════════════════╗
  ║                                          ║
  ║   🔐 CyberPass API                      ║
  ║   Servidor rodando na porta ${PORT}         ║
  ║   http://localhost:${PORT}                  ║
  ║                                          ║
  ╚══════════════════════════════════════════╝
  `);
});
