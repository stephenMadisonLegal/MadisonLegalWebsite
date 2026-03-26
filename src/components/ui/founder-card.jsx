import React from 'react';
import { cn } from '@/lib/utils';
import { Mail } from 'lucide-react';

const LinkedinIcon = ({ size = 24, className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export function FounderCard({ 
  name, 
  title, 
  bio, 
  imageUrl, 
  linkedin,
  email,
  reverse = false 
}) {
  return (
    <div className={cn(
      "flex flex-col md:flex-row items-center gap-8 md:gap-16 max-w-5xl mx-auto my-12 p-8 md:p-12 rounded-[2.5rem] bg-white border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-500",
      reverse ? "md:flex-row-reverse" : ""
    )}>
      <div className="w-full md:w-1/3 aspect-square rounded-[2rem] overflow-hidden relative shadow-inner bg-slate-100 flex-shrink-0 group">
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 bg-slate-50 border-2 border-dashed border-slate-200">
            <span className="text-sm font-bold uppercase tracking-widest text-slate-300">Photo Missing</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>
      
      <div className="w-full md:w-2/3 flex flex-col justify-center space-y-4">
        <div>
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">{name}</h3>
          <p className="text-lg font-bold text-blue-600 mt-3 uppercase tracking-widest">{title}</p>
        </div>
        
        <div className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-sky-400 rounded-full my-4"></div>
        
        <p className="text-slate-600 text-lg leading-relaxed font-medium">
          {bio || "Passionate about transforming the legal landscape through intelligent automation and strategic innovation. Combines deep industry expertise with cutting-edge technical acumen to drive unprecedented efficiency for top-tier law firms globally."}
        </p>

        <div className="flex gap-4 mt-8">
          {linkedin && (
            <a 
              href={linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-500 hover:text-white hover:bg-blue-600 hover:border-blue-600 transition-all shadow-sm hover:shadow-md hover:-translate-y-1 block"
              aria-label={`${name}'s LinkedIn Profile`}
            >
              <LinkedinIcon size={22} />
            </a>
          )}
          {email && (
            <a 
              href={`mailto:${email}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-500 hover:text-white hover:bg-blue-600 hover:border-blue-600 transition-all shadow-sm hover:shadow-md hover:-translate-y-1 block"
              aria-label={`Email ${name}`}
            >
              <Mail size={22} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
