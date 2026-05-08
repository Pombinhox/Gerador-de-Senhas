/**
 * ============================================================
 * 🔒 MIDDLEWARE DE SEGURANÇA — CyberPass
 * ============================================================
 *
 * 📚 O QUE É MIDDLEWARE?
 * Middleware são funções que interceptam as requisições HTTP
 * ANTES de chegarem às rotas. Funcionam como "filtros" que
 * podem modificar, validar ou bloquear requisições.
 *
 * Aqui configuramos:
 * 1. Helmet - Adiciona headers HTTP de segurança
 * 2. CORS - Controla quem pode acessar a API
 * 3. Rate Limiting - Previne ataques de força bruta
 * ============================================================
 */

import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';

/**
 * 🛡️ HELMET
 * Adiciona headers HTTP que protegem contra ataques comuns:
 * - X-Content-Type-Options: Previne MIME sniffing
 * - X-Frame-Options: Previne clickjacking
 * - Strict-Transport-Security: Força HTTPS
 * - Content-Security-Policy: Controla fontes de recursos
 */
export const helmetMiddleware = helmet();

/**
 * 🌐 CORS (Cross-Origin Resource Sharing)
 * 
 * 📚 O QUE É CORS?
 * Quando o frontend (porta 5173) faz uma requisição para o
 * backend (porta 3001), o navegador bloqueia por segurança.
 * CORS permite que o backend diga ao navegador:
 * "Ei, esse frontend pode me acessar!"
 * 
 * Sem CORS configurado, o navegador impede a comunicação
 * entre origens diferentes (portas diferentes = origens diferentes).
 */
export const corsMiddleware = cors({
  origin: [
    'http://localhost:5173',  // Vite dev server
    'http://localhost:4173',  // Vite preview
    'http://127.0.0.1:5173',
  ],
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
});

/**
 * ⏱️ RATE LIMITING
 * 
 * 📚 POR QUE RATE LIMITING É IMPORTANTE?
 * Sem limite de requisições, um atacante poderia:
 * 1. Fazer milhões de requisições por segundo (DDoS)
 * 2. Sobrecarregar o servidor
 * 3. Tentar explorar vulnerabilidades por força bruta
 * 
 * Com rate limiting, definimos um máximo de requisições
 * por IP em um período de tempo.
 */
export const rateLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,  // Janela de 1 minuto
  max: 100,                   // Máximo 100 requisições por minuto por IP
  message: {
    success: false,
    error: 'Muitas requisições. Tente novamente em 1 minuto.',
  },
  standardHeaders: true,      // Retorna info de rate limit nos headers
  legacyHeaders: false,       // Desativa headers antigos X-RateLimit-*
});
