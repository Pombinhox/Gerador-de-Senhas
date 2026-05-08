/**
 * ============================================================
 * 🎣 HOOK CUSTOMIZADO — usePasswordGenerator
 * ============================================================
 *
 * 📚 O QUE É UM HOOK CUSTOMIZADO?
 * Hooks customizados são funções que encapsulam lógica reutilizável.
 * Eles começam com "use" e podem usar outros hooks do React
 * (useState, useEffect, useCallback, etc.).
 *
 * Este hook encapsula TODA a lógica do gerador de senhas:
 * - Estado das opções (comprimento, tipos de caracteres)
 * - Estado da senha gerada
 * - Histórico de senhas
 * - Funções de gerar, copiar e limpar
 *
 * 📚 O QUE É ESTADO (STATE) NO REACT?
 * Estado é um dado que, quando muda, faz o React RECONSTRUIR
 * a interface automaticamente. É como uma planilha: quando
 * você muda um valor, tudo que depende dele se atualiza.
 *
 * useState() cria um estado e retorna:
 * [valorAtual, funçãoParaMudar]
 * ============================================================
 */

import { useState, useCallback } from 'react';
import { generatePassword } from '../services/api.js';
import { calculateStrength } from '../utils/strengthCalculator.js';

const DEFAULT_OPTIONS = {
  length: 16,
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: false,
  noRepeat: false,
};

export function usePasswordGenerator() {
  // Estados do hook
  const [password, setPassword] = useState('');
  const [options, setOptions] = useState(DEFAULT_OPTIONS);
  const [strength, setStrength] = useState({ score: 0, level: 'Nenhuma', color: '#1e1e2e', emoji: '⏳', percentage: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);
  const [autoCopy, setAutoCopy] = useState(false);
  const [toast, setToast] = useState(null);

  /**
   * Mostra um toast (notificação) por 3 segundos.
   */
  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => setToast(null), 3000);
  }, []);

  /**
   * Atualiza uma opção específica.
   * Usa o padrão de "atualização funcional" do setState
   * para garantir que sempre temos o valor mais recente.
   */
  const updateOption = useCallback((key, value) => {
    setOptions(prev => ({ ...prev, [key]: value }));
  }, []);

  /**
   * Copia o texto para a área de transferência.
   * Usa a API moderna navigator.clipboard.
   */
  const copyToClipboard = useCallback(async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast('Senha copiada! 📋', 'success');
      return true;
    } catch {
      showToast('Erro ao copiar senha', 'error');
      return false;
    }
  }, [showToast]);

  /**
   * Gera uma nova senha chamando o backend.
   * useCallback memoriza a função para evitar re-renders desnecessários.
   */
  const generate = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await generatePassword(options);

      if (result.success) {
        setPassword(result.password);

        // Calcula força localmente para animação mais rápida
        const localStrength = calculateStrength(result.password);
        setStrength(localStrength);

        // Adiciona ao histórico (máximo 10)
        setHistory(prev => {
          const newEntry = {
            id: Date.now(),
            password: result.password,
            strength: localStrength,
            timestamp: new Date().toLocaleTimeString('pt-BR'),
          };
          return [newEntry, ...prev].slice(0, 10);
        });

        // Auto-copy se ativado
        if (autoCopy) {
          await copyToClipboard(result.password);
        }
      } else {
        setError(result.error);
        showToast(result.error, 'error');
      }
    } catch (err) {
      const errorMsg = 'Erro ao conectar com o servidor';
      setError(errorMsg);
      showToast(errorMsg, 'error');
    } finally {
      setLoading(false);
    }
  }, [options, autoCopy, copyToClipboard, showToast]);

  /**
   * Limpa o histórico de senhas.
   */
  const clearHistory = useCallback(() => {
    setHistory([]);
    showToast('Histórico limpo! 🗑️', 'info');
  }, [showToast]);

  // Retorna todos os estados e funções que os componentes precisam
  return {
    password,
    options,
    strength,
    loading,
    error,
    history,
    autoCopy,
    toast,
    generate,
    updateOption,
    copyToClipboard,
    setAutoCopy,
    clearHistory,
  };
}
