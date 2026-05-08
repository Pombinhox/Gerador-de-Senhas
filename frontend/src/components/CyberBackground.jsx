/**
 * 🌌 CYBER BACKGROUND — Fundo animado cyberpunk
 *
 * Cria o efeito visual de grid animado e gradientes
 * que dão a atmosfera de cibersegurança à aplicação.
 */

import { motion } from 'framer-motion';

export default function CyberBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Gradiente de fundo principal */}
      <div className="absolute inset-0 bg-cyber-bg" />

      {/* Grid animado */}
      <div className="absolute inset-0 cyber-grid opacity-60" />

      {/* Gradientes decorativos */}
      <motion.div
        className="absolute -top-40 -right-40 w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(0, 240, 255, 0.06) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(255, 0, 170, 0.04) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />

      {/* Linha decorativa horizontal sutil */}
      <div
        className="absolute top-1/3 left-0 right-0 h-px opacity-20"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(0, 240, 255, 0.3), transparent)',
        }}
      />
    </div>
  );
}
