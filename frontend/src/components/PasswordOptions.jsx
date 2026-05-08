/**
 * ⚙️ PASSWORD OPTIONS — Opções de Geração
 *
 * Componente que permite o usuário configurar:
 * - Comprimento da senha (slider)
 * - Tipos de caracteres (checkboxes)
 * - Evitar repetição (toggle)
 */

import { motion } from 'framer-motion';
import { HiCheckCircle } from 'react-icons/hi2';

const CHAR_OPTIONS = [
  { key: 'uppercase', label: 'Maiúsculas', example: 'A-Z' },
  { key: 'lowercase', label: 'Minúsculas', example: 'a-z' },
  { key: 'numbers', label: 'Números', example: '0-9' },
  { key: 'symbols', label: 'Símbolos', example: '!@#$' },
];

export default function PasswordOptions({ options, onUpdateOption }) {
  return (
    <motion.div
      className="glass-card p-5 sm:p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h2 className="text-sm font-semibold text-cyber-muted uppercase tracking-wider mb-5">
        Configurações
      </h2>

      {/* Slider de comprimento */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm text-cyber-text font-medium" htmlFor="length-slider">
            Comprimento da Senha
          </label>
          <motion.span
            key={options.length}
            className="text-lg font-bold font-mono text-cyber-cyan"
            initial={{ scale: 1.3 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            {options.length}
          </motion.span>
        </div>

        <input
          type="range"
          id="length-slider"
          min="4"
          max="64"
          value={options.length}
          onChange={(e) => onUpdateOption('length', parseInt(e.target.value))}
          className="w-full"
          style={{
            background: `linear-gradient(to right, #00f0ff ${((options.length - 4) / 60) * 100}%, #1e1e2e ${((options.length - 4) / 60) * 100}%)`,
          }}
        />

        <div className="flex justify-between text-xs text-cyber-muted mt-1.5">
          <span>4</span>
          <span>64</span>
        </div>
      </div>

      {/* Checkboxes de tipo de caractere */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        {CHAR_OPTIONS.map((option, index) => (
          <motion.label
            key={option.key}
            className="cyber-checkbox group"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
          >
            <input
              type="checkbox"
              checked={options[option.key]}
              onChange={(e) => onUpdateOption(option.key, e.target.checked)}
              id={`option-${option.key}`}
            />
            <span className="checkmark">
              <HiCheckCircle className="w-4 h-4 text-cyber-cyan" />
            </span>
            <div className="flex flex-col">
              <span className="text-sm text-cyber-text font-medium group-hover:text-white transition-colors">
                {option.label}
              </span>
              <span className="text-xs text-cyber-muted font-mono">{option.example}</span>
            </div>
          </motion.label>
        ))}
      </div>

      {/* Toggle sem repetição */}
      <motion.div
        className="flex items-center justify-between pt-4 border-t border-cyber-border"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div>
          <span className="text-sm text-cyber-text font-medium block">Sem Repetição</span>
          <span className="text-xs text-cyber-muted">Evitar caracteres duplicados</span>
        </div>
        <button
          onClick={() => onUpdateOption('noRepeat', !options.noRepeat)}
          className={`toggle-switch ${options.noRepeat ? 'active' : ''}`}
          id="no-repeat-toggle"
          aria-label="Sem repetição"
        >
          <div className="toggle-knob" />
        </button>
      </motion.div>
    </motion.div>
  );
}
