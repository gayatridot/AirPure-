import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from './Modal';
import { Key, Check, ShieldAlert, Cpu } from 'lucide-react';

export const ApiKeyModal: React.FC = () => {
  const { isAiModalOpen, setIsAiModalOpen, geminiApiKey, setGeminiApiKey, showToast } = useApp();
  const [inputKey, setInputKey] = useState(geminiApiKey);

  const handleSave = () => {
    setGeminiApiKey(inputKey.trim());
    setIsAiModalOpen(false);
    if (inputKey.trim()) {
      showToast('Gemini AI key saved! Generative intelligence enabled.', 'success');
    } else {
      showToast('Switched to verified deterministic offline AI engine.', 'info');
    }
  };

  const handleClear = () => {
    setInputKey('');
    setGeminiApiKey('');
    setIsAiModalOpen(false);
    showToast('Key removed. AirPure is running on deterministic rule engines.', 'info');
  };

  return (
    <Modal
      isOpen={isAiModalOpen}
      onClose={() => setIsAiModalOpen(false)}
      title="AirPure Intelligence Settings"
      subtitle="Dual-engine architecture: Deterministic Rule Engine + Optional Gemini API"
      maxWidth="md"
    >
      <div className="space-y-5">
        
        {/* Engine Status Banner */}
        <div className="p-4 rounded-2xl bg-mint-soft border border-mint-border flex items-start gap-3">
          <Cpu className="w-5 h-5 text-forest-deep shrink-0 mt-0.5" />
          <div className="text-xs">
            <span className="font-bold text-forest-deep block mb-1">
              Zero-Key Guarantee
            </span>
            <p className="text-text-muted leading-relaxed">
              AirPure functions completely offline and reliably without any API key. All recommendations, source apportionment models, and legal letters use peer-reviewed deterministic algorithms.
            </p>
          </div>
        </div>

        {/* Gemini API Key Input */}
        <div>
          <label htmlFor="gemini-api-key-input" className="block text-xs font-bold text-forest-deep uppercase tracking-wider mb-2">
            Optional Google Gemini API Key
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Key className="w-4 h-4 text-text-dim" />
            </div>
            <input
              id="gemini-api-key-input"
              type="password"
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-mint-border bg-white text-xs font-mono text-forest-deep placeholder:text-text-dim/50 focus:outline-none focus:ring-2 focus:ring-mint-accent focus:border-transparent transition-all"
            />
          </div>
          <p className="text-[11px] text-text-dim mt-1.5 flex items-center gap-1">
            <ShieldAlert className="w-3.5 h-3.5 text-slate-muted" />
            <span>Key is stored strictly in your browser's local storage and never leaves your client.</span>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-mint-soft">
          <button
            type="button"
            onClick={handleClear}
            className="px-3.5 py-2 rounded-xl text-xs font-medium text-coral-soft hover:bg-coral-light transition-colors"
          >
            Clear / Run Deterministic
          </button>
          
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsAiModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-medium text-text-muted hover:bg-surface-muted transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-forest-deep text-white text-xs font-semibold hover:bg-forest transition-colors shadow-card focus:outline-none focus:ring-2 focus:ring-mint-accent"
            >
              <Check className="w-4 h-4 text-mint-accent" />
              <span>Save Settings</span>
            </button>
          </div>
        </div>

      </div>
    </Modal>
  );
};
