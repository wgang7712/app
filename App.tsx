import React, { useState } from 'react';
import UploadZone from './components/UploadZone';
import ComparisonView from './components/ComparisonView';
import PromptPanel from './components/PromptPanel';
import Button from './components/Button';
import { editImageWithGemini } from './services/geminiService';
import { ProcessingStatus } from './types';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [status, setStatus] = useState<ProcessingStatus>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleImageSelected = (base64: string) => {
    setOriginalImage(base64);
    setGeneratedImage(null);
    setStatus('idle');
    setErrorMsg(null);
  };

  const handleReset = () => {
    setOriginalImage(null);
    setGeneratedImage(null);
    setStatus('idle');
    setErrorMsg(null);
  };

  const handleGenerate = async (prompt: string) => {
    if (!originalImage) return;

    setStatus('processing');
    setErrorMsg(null);

    try {
      const resultBase64 = await editImageWithGemini(originalImage, prompt);
      setGeneratedImage(resultBase64);
      setStatus('success');
    } catch (error: any) {
      console.error("Generation failed:", error);
      setStatus('error');
      setErrorMsg(error.message || "Failed to edit image. Please try again.");
    }
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              Product Studio AI
            </h1>
          </div>
          <div className="flex items-center space-x-4">
             {originalImage && (
               <Button variant="ghost" onClick={handleReset} className="text-sm">
                 New Project
               </Button>
             )}
             <a href="https://ai.google.dev" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-slate-300 transition-colors">
               <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
             </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Error Notification */}
        {errorMsg && (
          <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center text-red-400">
            <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {errorMsg}
          </div>
        )}

        {!originalImage ? (
          /* Empty State - Upload */
          <div className="max-w-2xl mx-auto mt-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="text-center mb-10">
              <h2 className="text-4xl font-bold text-white mb-4">Transform Product Photos in Seconds</h2>
              <p className="text-lg text-slate-400">
                Remove backgrounds, fix lighting, or completely change the setting using natural language commands.
              </p>
            </div>
            <UploadZone onImageSelected={handleImageSelected} />
            
            {/* Feature Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 text-center">
              {[
                { title: "Remove Backgrounds", desc: "Clean cutouts instantly" },
                { title: "Generative Edit", desc: "Add or remove objects" },
                { title: "Studio Lighting", desc: "Fix shadows and tone" }
              ].map((item, i) => (
                <div key={i} className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/30">
                  <h3 className="font-semibold text-slate-200">{item.title}</h3>
                  <p className="text-sm text-slate-500 mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Editor State */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Left Col: Image Display */}
            <div className="lg:col-span-2 order-2 lg:order-1">
              <ComparisonView 
                originalImage={originalImage} 
                generatedImage={generatedImage} 
                isProcessing={status === 'processing'} 
              />
            </div>

            {/* Right Col: Controls */}
            <div className="lg:col-span-1 order-1 lg:order-2 sticky top-24">
              <PromptPanel 
                onGenerate={handleGenerate} 
                isProcessing={status === 'processing'} 
              />
              
              <div className="mt-6 p-4 rounded-xl bg-slate-800/30 border border-slate-700/30">
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Tips for best results</h4>
                <ul className="text-sm text-slate-500 space-y-2 list-disc list-inside">
                  <li>Be specific about what to keep vs. remove.</li>
                  <li>Mention lighting conditions (e.g., "soft studio light").</li>
                  <li>Use "background" keyword for full replacements.</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;