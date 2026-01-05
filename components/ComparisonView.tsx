import React from 'react';

interface ComparisonViewProps {
  originalImage: string;
  generatedImage: string | null;
  isProcessing: boolean;
}

const ComparisonView: React.FC<ComparisonViewProps> = ({ originalImage, generatedImage, isProcessing }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full animate-in fade-in duration-500">
      {/* Original Image */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-400 uppercase tracking-wider">Original</span>
        </div>
        <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-slate-800/50 border border-slate-700/50 shadow-inner">
          <img 
            src={originalImage} 
            alt="Original" 
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      {/* Generated Image or Placeholder */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-indigo-400 uppercase tracking-wider">Result</span>
          {generatedImage && (
             <a 
               href={generatedImage} 
               download="edited-product.png"
               className="text-xs text-indigo-400 hover:text-indigo-300 underline cursor-pointer"
             >
               Download
             </a>
          )}
        </div>
        <div className={`relative aspect-square w-full rounded-xl overflow-hidden bg-slate-800/50 border border-slate-700/50 shadow-inner flex items-center justify-center ${!generatedImage ? 'border-dashed' : ''}`}>
          
          {isProcessing ? (
            <div className="flex flex-col items-center space-y-4 p-8 text-center">
              <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
              <p className="text-indigo-300 animate-pulse font-medium">Refining image...</p>
              <p className="text-xs text-slate-500 max-w-[200px]">Using Gemini 2.5 Flash Image to process your request</p>
            </div>
          ) : generatedImage ? (
            <img 
              src={generatedImage} 
              alt="Generated Result" 
              className="w-full h-full object-contain animate-in zoom-in-95 duration-300"
            />
          ) : (
            <div className="text-slate-500 text-center p-8">
              <svg className="w-12 h-12 mx-auto mb-3 opacity-20" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
              </svg>
              <p>Ready to generate</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComparisonView;