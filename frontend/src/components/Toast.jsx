import { motion, AnimatePresence } from 'framer-motion';
import { HiCheckCircle, HiExclamationTriangle, HiInformationCircle, HiXMark } from 'react-icons/hi2';

const ICONS = {
  success: HiCheckCircle,
  error: HiExclamationTriangle,
  info: HiInformationCircle,
};

const COLORS = {
  success: { bg: 'rgba(0, 255, 136, 0.1)', border: 'rgba(0, 255, 136, 0.3)', text: '#00ff88' },
  error: { bg: 'rgba(255, 51, 85, 0.1)', border: 'rgba(255, 51, 85, 0.3)', text: '#ff3355' },
  info: { bg: 'rgba(0, 240, 255, 0.1)', border: 'rgba(0, 240, 255, 0.3)', text: '#00f0ff' },
};

export default function Toast({ toast }) {
  return (
    <div className="fixed top-4 right-4 z-50">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            className="flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg backdrop-blur-md max-w-sm"
            style={{
              background: COLORS[toast.type]?.bg || COLORS.info.bg,
              border: `1px solid ${COLORS[toast.type]?.border || COLORS.info.border}`,
            }}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          >
            {(() => {
              const Icon = ICONS[toast.type] || ICONS.info;
              const color = COLORS[toast.type]?.text || COLORS.info.text;
              return <Icon className="w-5 h-5 flex-shrink-0" style={{ color }} />;
            })()}
            <span className="text-sm text-cyber-text font-medium">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
