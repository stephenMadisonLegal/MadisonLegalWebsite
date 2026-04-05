import { Button } from "@/components/ui/button";
import React from "react";

const ICONS_ROW1 = [
  "https://cdn-icons-png.flaticon.com/512/5968/5968854.png", // Google Docs/Sheets
  "https://cdn-icons-png.flaticon.com/512/732/732221.png",   // Microsoft
  "https://cdn-icons-png.flaticon.com/512/733/733609.png",   // GitHub (placeholder)
  "https://cdn-icons-png.flaticon.com/512/732/732084.png",   // Basecamp
  "https://cdn-icons-png.flaticon.com/512/733/733585.png",   // WhatsApp
  "https://cdn-icons-png.flaticon.com/512/281/281763.png",   // Clio (placeholder)
  "https://cdn-icons-png.flaticon.com/512/888/888879.png",   // Outlook
];

const ICONS_ROW2 = [
  "https://cdn-icons-png.flaticon.com/512/174/174857.png",   // LinkedIn
  "https://cdn-icons-png.flaticon.com/512/906/906324.png",   // Hubspot (placeholder)
  "https://cdn-icons-png.flaticon.com/512/888/888841.png",   // Slack
  "https://cdn-icons-png.flaticon.com/512/5968/5968875.png", // SalesForce (placeholder)
  "https://cdn-icons-png.flaticon.com/512/906/906361.png",   // Gmail
  "https://cdn-icons-png.flaticon.com/512/732/732190.png",   // Drive
  "https://cdn-icons-png.flaticon.com/512/888/888847.png",   // Excel (placeholder)
];

// Utility to repeat icons enough times
const repeatedIcons = (icons, repeat = 4) => Array.from({ length: repeat }).flatMap(() => icons);

export default function IntegrationHero() {
  return (
    <section className="relative py-32 overflow-hidden bg-slate-50 dark:bg-slate-900 mx-2 md:mx-6 my-12 rounded-[3rem]">
      {/* Light grid background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.04)_1px,transparent_1px)] dark:bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 text-center">
        <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold rounded-full border border-blue-200 bg-white text-blue-700 shadow-sm">
          ⚡ Seamless Integrations
        </span>
        <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Integrate with your favorite tools
        </h2>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-medium">
          Connect MadisonLegal's AI automation directly to Clio, Gmail, Outlook, Google Sheets, Excel, LinkedIn, Hubspot, SalesForce, and more.
        </p>

        {/* Carousel */}
        <div className="mt-16 overflow-hidden relative pb-4 border-y border-slate-200/50 py-12">
          {/* Row 1 */}
          <div className="flex gap-10 whitespace-nowrap animate-scroll-left">
            {repeatedIcons(ICONS_ROW1, 4).map((src, i) => (
              <div key={i} className="h-20 w-20 flex-shrink-0 rounded-full bg-white dark:bg-slate-800 shadow-lg border border-slate-100 flex items-center justify-center">
                <img src={src} alt="icon" className="h-10 w-10 object-contain opacity-80 hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>

          {/* Row 2 */}
          <div className="flex gap-10 whitespace-nowrap mt-8 animate-scroll-right">
            {repeatedIcons(ICONS_ROW2, 4).map((src, i) => (
              <div key={i} className="h-20 w-20 flex-shrink-0 rounded-full bg-white dark:bg-slate-800 shadow-lg border border-slate-100 flex items-center justify-center">
                <img src={src} alt="icon" className="h-10 w-10 object-contain opacity-80 hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>

          {/* Fade overlays */}
          <div className="absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-slate-50 dark:from-slate-900 to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-slate-50 dark:from-slate-900 to-transparent pointer-events-none" />
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-scroll-left {
          animation: scroll-left 40s linear infinite;
        }
        .animate-scroll-right {
          animation: scroll-right 40s linear infinite;
        }
      `}} />
    </section>
  );
}
