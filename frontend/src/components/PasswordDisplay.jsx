/**
 * 🔑 PASSWORD DISPLAY — Exibição da Senha
 *
 * Componente que mostra a senha gerada, botão de gerar,
 * botão de copiar e toggle de cópia automática.
 *
 * 📚 O QUE É COMPONENTIZAÇÃO?
 * Componentização é dividir a interface em pedaços reutilizáveis.
 * Cada componente é responsável por UMA parte da interface.
 * Isso torna o código:
 * - Mais organizado (cada arquivo tem um propósito)
 * - Mais fácil de manter (muda um componente sem afetar outros)
 * - Reutilizável (pode usar o mesmo componente em lugares diferentes)
 */

import { motion, AnimatePresence } from 'framer-motion';
import { HiClipboardDocument, HiArrowPath, HiBolt } from 'react-icons/hi2';

export default function PasswordDisplay({
  password,
  loading,
  autoCopy,
  onGenerate,
  onCopy,
  onToggleAutoCopy,
}) {
  return (
    <motion.div
      className="glass-card p-5 sm:p-6 neon-glow-cyan"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      {/* Campo de exibição da senha */}
      <div className="relative mb-4">
        <div
          className="w-full px-4 py-4 sm:py-5 rounded-xl font-mono text-base sm:text-lg md:text-xl text-center break-all min-h-[60px] flex items-center justify-center select-all"
          style={{
            background: 'rgba(10, 10, 15, 0.8)',
            border: '1px solid rgba(0, 240, 255, 0.1)',
            color: password ? '#e0e0f0' : '#6b7280',
            letterSpacing: '0.08em',
          }}
          id="password-display"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={password || 'placeholder'}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              {password || 'Clique em Gerar para criar uma senha'}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* Botões de ação */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Botão Gerar Senha */}
        <motion.button
          onClick={onGenerate}
          disabled={loading}
          className="flex-1 flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.2), rgba(0, 255, 136, 0.15))',
            border: '1px solid rgba(0, 240, 255, 0.3)',
            color: '#00f0ff',
          }}
          whileHover={{ scale: 1.02, boxShadow: '0 0 25px rgba(0, 240, 255, 0.3)' }}
          whileTap={{ scale: 0.98 }}
          id="generate-button"
        >
          <motion.span
            animate={loading ? { rotate: 360 } : {}}
            transition={{ duration: 0.8, repeat: loading ? Infinity : 0, ease: 'linear' }}
          >
            {loading ? <HiArrowPath className="w-5 h-5" /> : <HiBolt className="w-5 h-5" />}
          </motion.span>
          {loading ? 'Gerando...' : 'Gerar Senha'}
        </motion.button>

        {/* Botão Copiar */}
        <motion.button
          onClick={() => onCopy(password)}
          disabled={!password}
          className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
          style={{
            background: 'rgba(30, 30, 46, 0.8)',
            border: '1px solid rgba(0, 240, 255, 0.1)',
            color: '#e0e0f0',
          }}
          whileHover={password ? { scale: 1.02, borderColor: 'rgba(0, 240, 255, 0.3)' } : {}}
          whileTap={password ? { scale: 0.98 } : {}}
          id="copy-button"
        >
          <HiClipboardDocument className="w-5 h-5" />
          Copiar
        </motion.button>
      </div>

      {/* Toggle Auto-Copy */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-cyber-border">
        <span className="text-sm text-cyber-muted">Copiar automaticamente</span>
        <button
          onClick={onToggleAutoCopy}
          className={`toggle-switch ${autoCopy ? 'active' : ''}`}
          id="auto-copy-toggle"
          aria-label="Copiar automaticamente"
        >
          <div className="toggle-knob" />
        </button>
      </div>
    </motion.div>
  );
}
