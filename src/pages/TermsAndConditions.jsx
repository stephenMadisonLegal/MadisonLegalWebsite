import React from "react";
import termsText from "@/content/T&S.md?raw";
import { SEO } from "@/components/ui/seo";
import { FileText } from "lucide-react";

export default function TermsAndConditions() {
  const paragraphs = termsText.split('\n\n');

  return (
    <div className="w-full flex-1 pt-20 pb-32 bg-white dark:bg-slate-950 relative overflow-hidden">
      <SEO 
        title="Terms & Conditions | MadisonLegal" 
        description="The legal agreement governing your use of MadisonLegal's AI automation services and software." 
      />
      
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50/50 dark:bg-blue-900/10 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="mb-16 text-center">
          <div className="inline-flex items-center justify-center p-3 mb-6 rounded-2xl bg-blue-50 dark:bg-blue-900/20 text-blue-600">
            <FileText size={32} />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">
            Terms & Conditions
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 font-medium">
            Effective Date: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </div>

        <div className="prose prose-slate dark:prose-invert max-w-none">
          <div className="bg-slate-50/50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 rounded-[2.5rem] p-8 md:p-12 shadow-sm">
            <div className="space-y-8 text-slate-600 dark:text-slate-300 leading-relaxed text-base md:text-lg">
              {paragraphs.map((paragraph, i) => {
                const cleanParagraph = paragraph.trim();
                if (cleanParagraph.startsWith('# ')) {
                  return <h1 key={i} className="text-3xl font-extrabold text-slate-900 dark:text-white mt-12 mb-6 first:mt-0">{cleanParagraph.replace('# ', '')}</h1>;
                }
                if (cleanParagraph.startsWith('## ')) {
                  return <h2 key={i} className="text-2xl font-bold text-slate-900 dark:text-white mt-10 mb-4">{cleanParagraph.replace('## ', '')}</h2>;
                }
                const isNumericHeader = cleanParagraph.match(/^\d+\./);
                if (isNumericHeader) {
                  return (
                    <h3 key={i} className="text-xl font-bold text-slate-900 dark:text-white mt-8 mb-4">
                      {cleanParagraph}
                    </h3>
                  );
                }
                return <p key={i} className="mb-4">{paragraph}</p>;
              })}
            </div>
          </div>
        </div>
        
        <div className="mt-16 p-10 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[3rem] text-center shadow-sm">
          <h3 className="text-2xl md:text-3xl font-extrabold mb-4 text-slate-900 dark:text-white">Agreement Notice</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto text-lg font-medium">
            By accessing or using our services, you agree to be bound by these Terms. If you do not agree, please do not use our automation products.
          </p>
          <a 
            href="/book-a-demo" 
            className="inline-block px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/40 transition-all transform hover:-translate-y-0.5"
          >
            Schedule Briefing
          </a>
        </div>
      </div>
    </div>
  );
}
