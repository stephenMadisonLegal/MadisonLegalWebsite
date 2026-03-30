import React, { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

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

  const fullPagePath = title === "Privacy Policy" ? "/privacy-policy" : "/terms-and-conditions";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      <div className="relative bg-white dark:bg-slate-900 rounded-2xl md:rounded-[2rem] shadow-2xl w-full max-w-4xl max-h-full flex flex-col transform transition-all animate-in fade-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800">
        
        <div className="flex items-center justify-between px-6 py-5 md:px-8 md:py-6 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">{title}</h2>
          <button 
            onClick={onClose}
            className="p-2 md:p-3 rounded-full bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-900/40 hover:text-blue-600 text-slate-400 border border-slate-100 dark:border-slate-700 transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="p-6 md:p-8 overflow-y-auto flex-1 text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed space-y-6">
          {textContent.split('\n\n').map((paragraph, i) => {
            const cleanParagraph = paragraph.trim();
            if (cleanParagraph.startsWith('# ')) {
              return <h1 key={i} className="text-3xl font-extrabold text-slate-900 dark:text-white mt-10 mb-6">{cleanParagraph.replace('# ', '')}</h1>;
            }
            if (cleanParagraph.startsWith('## ')) {
              return <h2 key={i} className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">{cleanParagraph.replace('## ', '')}</h2>;
            }
            const isNumericHeader = cleanParagraph.match(/^\d+\./);
            if (isNumericHeader) {
                return <h3 key={i} className="text-xl font-bold text-slate-900 dark:text-white mt-8 mb-4">{cleanParagraph}</h3>;
            }
            return <p key={i}>{paragraph}</p>;
          })}
        </div>
        
        <div className="px-6 py-5 md:px-8 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 rounded-b-2xl md:rounded-b-[2rem] flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link 
            to={fullPagePath}
            onClick={onClose}
            className="flex items-center space-x-2 text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 font-semibold transition-colors group"
          >
            <ExternalLink size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            <span>View Full Page</span>
          </Link>

          <button 
            onClick={onClose}
            className="w-full sm:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-colors"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
}
