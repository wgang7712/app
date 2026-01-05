import React, { useState } from 'react';
import Button from './Button';

interface PromptPanelProps {
  onGenerate: (prompt: string) => void;
  isProcessing: boolean;
}

const QUICK_ACTIONS = [
  "Remove background",
  "Add a clean white studio background",
  "Place product on a wooden table",
  "Make the lighting warmer",
  "Add a soft shadow below",
  "Remove any text or logos"
];

const PromptPanel: React.FC<PromptPanelProps> = ({ onGenerate, isProcessing }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    onGenerate(prompt);
  };

  const handleQuickAction = (action: string) => {
    setPrompt(action);
    // Optional: Auto-submit on quick action click
    // onGenerate(action); 
  };

  return (
    <div className="space-y-6 bg-slate-800/40 p-6 rounded-2xl border border-white/5">
      <div>
        <h3 className="text-lg font-semibold text-white mb-2">Edit Instructions</h3>
        <p className="text-slate-400 text-sm mb-4">Describe how you want to change the image.</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., Change background to a marble countertop..."
              className="w-full h-32 bg-slate-900/50 border border-slate-700 text-white rounded-xl p-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 placeholder-slate-500 resize-none transition-all"
              disabled={isProcessing}
            />
            <div className="absolute bottom-3 right-3 text-xs text-slate-500">
              {prompt.length} chars
            </div>
          </div>
          
          <Button 
            type="submit" 
            isLoading={isProcessing} 
            disabled={!prompt.trim()} 
            className="w-full py-3 text-lg shadow-indigo-500/25"
            icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
          >
            Generate Edit
          </Button>
        </form>
      </div>

      <div>
        <div className="flex items-center space-x-2 mb-3">
          <div className="h-px bg-slate-700 flex-1"></div>
          <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">Quick Presets</span>
          <div className="h-px bg-slate-700 flex-1"></div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {QUICK_ACTIONS.map((action, idx) => (
            <button
              key={idx}
              onClick={() => handleQuickAction(action)}
              disabled={isProcessing}
              className="text-left text-sm px-3 py-2 rounded-lg bg-slate-700/30 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-transparent hover:border-slate-600 truncate"
              title={action}
            >
              {action}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PromptPanel;