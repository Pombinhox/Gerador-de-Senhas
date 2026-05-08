/**
 * 🛡️ HEADER — Cabeçalho do CyberPass
 *
 * Exibe o logo, título e subtítulo da aplicação
 * com efeitos de gradiente neon e animações de entrada.
 */

import { motion } from 'framer-motion';
import { HiShieldCheck } from 'react-icons/hi2';

export default function Header() {
  return (
    <motion.header
      className="text-center mb-8 sm:mb-10"
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Logo animado */}
      <motion.div
        className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-2xl mb-4 sm:mb-5"
        style={{
          background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.15), rgba(255, 0, 170, 0.1))',
          border: '1px solid rgba(0, 240, 255, 0.2)',
        }}
        whileHover={{ scale: 1.05, rotate: 5 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        <HiShieldCheck className="w-8 h-8 sm:w-10 sm:h-10 text-cyber-cyan" />
      </motion.div>

      {/* Título com gradiente */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-2 sm:mb-3">
        <span
          className="bg-clip-text text-transparent"
          style={{
            backgroundImage: 'linear-gradient(135deg, #00f0ff, #00ff88, #00f0ff)',
            backgroundSize: '200% auto',
          }}
        >
          CyberPass
        </span>
      </h1>

      {/* Subtítulo */}
      <p className="text-cyber-muted text-sm sm:text-base font-light tracking-wide">
        Gerador de Senhas Fortes com Criptografia Avançada
      </p>

      {/* Linha decorativa */}
      <motion.div
        className="mx-auto mt-4 sm:mt-5 h-px max-w-xs"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(0, 240, 255, 0.4), transparent)',
        }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      />
    </motion.header>
  );
}
