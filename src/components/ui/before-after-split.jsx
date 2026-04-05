import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Clock, FileWarning, SearchX, CheckCircle, Zap, ShieldCheck, TrendingUp } from "lucide-react";

const BeforeAfterSplit = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            The Cost of the Status Quo
          </h2>
          <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto">
            See exactly how automated legal infrastructure compares to traditional, manual workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 relative">
          
          {/* THE OLD WAY (LEFT) */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col h-full bg-slate-50 border border-slate-200 rounded-3xl p-8 lg:p-12 shadow-sm"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="h-12 w-12 rounded-xl bg-red-100 flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900">Manual Practice</h3>
                <p className="text-sm font-semibold text-red-600 uppercase tracking-wide">The Old Way</p>
              </div>
            </div>

            <ul className="space-y-6 flex-1 mt-4">
              {[
                { icon: Clock, text: "Hours lost to manual data entry across disparate systems." },
                { icon: FileWarning, text: "Human error during intake leading to missed conflicts." },
                { icon: SearchX, text: "Chasing signatures and hunting down case updates." },
                { icon: AlertTriangle, text: "Burnout from repetitive administrative overhead." },
              ].map((item, i) => (
                <li key={i} className="flex items-start space-x-4">
                  <div className="mt-1 bg-slate-200 p-1.5 rounded-full shrink-0">
                    <item.icon className="h-4 w-4 text-slate-500" />
                  </div>
                  <span className="text-slate-600 text-lg leading-relaxed">{item.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* THE AI WAY (RIGHT) */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col h-full bg-white rounded-3xl p-1 relative overflow-hidden group shadow-2xl"
          >
            {/* Animated Glow Border */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-500 to-purple-600 opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-500"></div>
            
            <div className="relative flex flex-col h-full bg-white border border-slate-100 rounded-[1.4rem] p-8 lg:p-12 z-10">
              <div className="flex items-center space-x-3 mb-6">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">MadisonLegal AI</h3>
                  <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide">The New Standard</p>
                </div>
              </div>

              <ul className="space-y-6 flex-1 mt-4">
                {[
                  { icon: CheckCircle, text: "Client intake auto-syncs securely via webhook logic." },
                  { icon: Zap, text: "Flawless document generation initialized instantly." },
                  { icon: ShieldCheck, text: "Automated e-signature dispatch and tracking." },
                  { icon: TrendingUp, text: "Hundreds of billable hours reclaimed for deep work." },
                ].map((item, i) => (
                  <li key={i} className="flex items-start space-x-4">
                    <div className="mt-1 bg-blue-100 p-1.5 rounded-full shrink-0">
                      <item.icon className="h-4 w-4 text-blue-600" />
                    </div>
                    <span className="text-slate-600 text-lg leading-relaxed">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default BeforeAfterSplit;
