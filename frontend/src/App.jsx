/**
 * 🏠 APP — Componente Raiz do CyberPass
 *
 * 📚 O QUE É O COMPONENTE RAIZ?
 * Em React, toda aplicação tem um componente raiz (App) que
 * contém todos os outros componentes. É a "árvore" principal.
 *
 * Este componente:
 * 1. Usa o hook customizado usePasswordGenerator
 * 2. Orquestra todos os componentes filhos
 * 3. Passa dados e funções via PROPS para cada componente
 *
 * 📚 O QUE SÃO PROPS?
 * Props (properties) são dados que um componente PAI passa
 * para um componente FILHO. É a forma de comunicação
 * "de cima para baixo" no React.
 */

import { usePasswordGenerator } from './hooks/usePasswordGenerator.js';
import CyberBackground from './components/CyberBackground.jsx';
import Header from './components/Header.jsx';
import PasswordDisplay from './components/PasswordDisplay.jsx';
import PasswordOptions from './components/PasswordOptions.jsx';
import StrengthMeter from './components/StrengthMeter.jsx';
import PasswordHistory from './components/PasswordHistory.jsx';
import Toast from './components/Toast.jsx';

export default function App() {
  const {
    password,
    options,
    strength,
    loading,
    history,
    autoCopy,
    toast,
    generate,
    updateOption,
    copyToClipboard,
    setAutoCopy,
    clearHistory,
  } = usePasswordGenerator();

  return (
    <>
      {/* Fundo animado cyberpunk */}
      <CyberBackground />

      {/* Toast de notificações */}
      <Toast toast={toast} />

      {/* Layout principal */}
      <main className="relative min-h-screen flex flex-col items-center justify-start px-4 py-8 sm:py-12">
        <div className="w-full max-w-lg space-y-4 sm:space-y-5">
          {/* Cabeçalho */}
          <Header />

          {/* Exibição da senha + botões */}
          <PasswordDisplay
            password={password}
            loading={loading}
            autoCopy={autoCopy}
            onGenerate={generate}
            onCopy={copyToClipboard}
            onToggleAutoCopy={() => setAutoCopy(prev => !prev)}
          />

          {/* Indicador de força */}
          <StrengthMeter strength={strength} />

          {/* Opções de geração */}
          <PasswordOptions
            options={options}
            onUpdateOption={updateOption}
          />

          {/* Histórico de senhas */}
          <PasswordHistory
            history={history}
            onCopy={copyToClipboard}
            onClear={clearHistory}
          />

          {/* Footer */}
          <footer className="text-center pt-4 pb-6">
            <p className="text-xs text-cyber-muted opacity-50">
              CyberPass v1.0 — Geração criptograficamente segura com{' '}
              <span className="font-mono text-cyber-cyan opacity-70">crypto.randomBytes()</span>
            </p>
          </footer>
        </div>
      </main>
    </>
  );
}
