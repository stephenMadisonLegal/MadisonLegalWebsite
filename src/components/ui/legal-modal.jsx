import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export function LegalModal({ isOpen, onClose, title, textContent }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      <div className="relative bg-white rounded-2xl md:rounded-[2rem] shadow-2xl w-full max-w-4xl max-h-full flex flex-col transform transition-all animate-in fade-in zoom-in-95 duration-200">
        
        <div className="flex items-center justify-between px-6 py-5 md:px-8 md:py-6 border-b border-slate-100">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">{title}</h2>
          <button 
            onClick={onClose}
            className="p-2 md:p-3 rounded-full bg-slate-50 hover:bg-blue-50 hover:text-blue-600 text-slate-400 border border-slate-100 transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="p-6 md:p-8 overflow-y-auto flex-1 text-slate-600 text-sm md:text-base leading-relaxed space-y-6">
          {textContent.split('\n\n').map((paragraph, i) => {
            // Check if paragraph is a header (starts with number like "1.")
            const isHeader = paragraph.match(/^\d+\./);
            if (isHeader) {
                return <h3 key={i} className="text-xl font-bold text-slate-900 mt-8 mb-4">{paragraph}</h3>;
            }
            return <p key={i}>{paragraph}</p>;
          })}
        </div>
        
        <div className="px-6 py-5 md:px-8 border-t border-slate-100 bg-slate-50 rounded-b-2xl md:rounded-b-[2rem] flex justify-end">
          <button 
            onClick={onClose}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-colors"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
}
