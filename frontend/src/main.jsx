/**
 * 📚 ENTRY POINT — Ponto de Entrada do React
 *
 * Este é o primeiro arquivo JavaScript que o Vite carrega.
 * Ele faz apenas duas coisas:
 * 1. Importa os estilos globais (Tailwind CSS)
 * 2. Renderiza o componente App no DOM
 *
 * 📚 COMO O REACT FUNCIONA?
 * React usa um conceito chamado "Virtual DOM":
 * 1. React cria uma cópia virtual da página (Virtual DOM)
 * 2. Quando o estado muda, React atualiza o Virtual DOM
 * 3. React compara o Virtual DOM com o DOM real (diffing)
 * 4. Só atualiza no DOM real o que realmente mudou
 *
 * Isso torna as atualizações muito eficientes!
 *
 * StrictMode é um wrapper de desenvolvimento que:
 * - Detecta efeitos colaterais inseguros
 * - Alerta sobre APIs depreciadas
 * - Renderiza componentes duas vezes (apenas em dev) para detectar bugs
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
