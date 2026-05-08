import { motion, AnimatePresence } from 'framer-motion';
import { HiClipboardDocument, HiTrash, HiClock } from 'react-icons/hi2';

export default function PasswordHistory({ history, onCopy, onClear }) {
  if (history.length === 0) return null;

  return (
    <motion.div
      className="glass-card p-5 sm:p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <HiClock className="w-4 h-4 text-cyber-muted" />
          <h2 className="text-sm font-semibold text-cyber-muted uppercase tracking-wider">
            Histórico
          </h2>
          <span className="text-xs px-2 py-0.5 rounded-full bg-cyber-border text-cyber-muted font-mono">
            {history.length}
          </span>
        </div>
        <motion.button
          onClick={onClear}
          className="flex items-center gap-1.5 text-xs text-cyber-muted hover:text-cyber-red transition-colors px-2 py-1 rounded-lg"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          id="clear-history-button"
        >
          <HiTrash className="w-3.5 h-3.5" />
          Limpar
        </motion.button>
      </div>

      <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
        <AnimatePresence initial={false}>
          {history.map((entry, index) => (
            <motion.div
              key={entry.id}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl group transition-colors"
              style={{
                background: 'rgba(10, 10, 15, 0.5)',
                border: '1px solid rgba(30, 30, 46, 0.5)',
              }}
              initial={{ opacity: 0, x: -20, height: 0 }}
              animate={{ opacity: 1, x: 0, height: 'auto' }}
              exit={{ opacity: 0, x: 20, height: 0 }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              whileHover={{
                background: 'rgba(0, 240, 255, 0.03)',
                borderColor: 'rgba(0, 240, 255, 0.1)',
              }}
            >
              <div
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{
                  background: entry.strength.color,
                  boxShadow: `0 0 6px ${entry.strength.color}60`,
                }}
              />
              <span className="flex-1 font-mono text-xs sm:text-sm text-cyber-text truncate">
                {entry.password}
              </span>
              <span className="text-[10px] text-cyber-muted font-mono hidden sm:block flex-shrink-0">
                {entry.timestamp}
              </span>
              <motion.button
                onClick={() => onCopy(entry.password)}
                className="p-1.5 rounded-lg text-cyber-muted hover:text-cyber-cyan transition-colors opacity-0 group-hover:opacity-100 flex-shrink-0"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Copiar esta senha"
              >
                <HiClipboardDocument className="w-4 h-4" />
              </motion.button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <p className="text-[10px] text-cyber-muted text-center mt-3 opacity-60">
        🔒 Senhas mantidas apenas em memória — não são salvas em disco
      </p>
    </motion.div>
  );
}
