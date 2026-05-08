/**
 * 📊 STRENGTH METER — Indicador de Força da Senha
 *
 * Exibe uma barra animada que indica visualmente
 * a segurança da senha gerada. Usa Framer Motion
 * para transições suaves entre níveis.
 */

import { motion } from 'framer-motion';

export default function StrengthMeter({ strength }) {
  const { percentage, level, color, emoji } = strength;

  return (
    <motion.div
      className="glass-card p-5 sm:p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-cyber-muted uppercase tracking-wider">
          Força da Senha
        </h2>
        <motion.div
          className="flex items-center gap-1.5"
          key={level}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <span className="text-base">{emoji}</span>
          <span
            className="text-sm font-semibold"
            style={{ color }}
          >
            {level}
          </span>
        </motion.div>
      </div>

      {/* Barra de progresso */}
      <div
        className="w-full h-2.5 rounded-full overflow-hidden"
        style={{ background: 'rgba(30, 30, 46, 0.8)' }}
      >
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          animate={{
            width: `${percentage}%`,
            background: color,
            boxShadow: `0 0 10px ${color}60, 0 0 20px ${color}30`,
          }}
          transition={{
            width: { duration: 0.6, ease: 'easeOut' },
            background: { duration: 0.4 },
          }}
        />
      </div>

      {/* Indicadores segmentados */}
      <div className="flex justify-between mt-2.5">
        {[1, 2, 3, 4, 5].map((segment) => {
          const segmentMin = (segment - 1) * 20;
          const isActive = percentage > segmentMin;
          return (
            <motion.div
              key={segment}
              className="flex-1 mx-0.5 h-1 rounded-full"
              style={{
                background: isActive ? color : 'rgba(30, 30, 46, 0.8)',
              }}
              animate={{
                opacity: isActive ? 1 : 0.3,
                boxShadow: isActive ? `0 0 6px ${color}40` : 'none',
              }}
              transition={{ duration: 0.3, delay: segment * 0.05 }}
            />
          );
        })}
      </div>

      {/* Score numérico */}
      {percentage > 0 && (
        <motion.p
          className="text-xs text-cyber-muted text-center mt-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Score: <span className="font-mono font-semibold" style={{ color }}>{percentage}</span>/100
        </motion.p>
      )}
    </motion.div>
  );
}
