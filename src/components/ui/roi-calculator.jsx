import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, TrendingUp, Clock, DollarSign } from "lucide-react";

export default function RoiCalculator() {
  const [casesPerMonth, setCasesPerMonth] = useState(50);
  
  // Assumptions
  const hoursSavedPerCase = 3; 
  const hourlyRate = 250;

  // Calculations
  const monthlyHoursSaved = casesPerMonth * hoursSavedPerCase;
  const yearlyHoursSaved = monthlyHoursSaved * 12;
  const yearlySavings = yearlyHoursSaved * hourlyRate;

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 max-w-5xl relative z-10">
        
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-4 text-blue-600">
            <Calculator className="h-8 w-8" />
            <span className="text-sm font-bold uppercase tracking-widest">
              ROI Calculator
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Calculate Your Firm's Potential
          </h2>
          <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto">
            See how much billable time and overhead revenue your firm reclaims by automating routine casework.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 shadow-xl rounded-[2rem] p-8 md:p-12 relative overflow-hidden">
          {/* Subtle gradient accent */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-purple-600"></div>
          
          <div className="mb-12">
            <label className="flex items-center justify-between mb-6">
              <span className="text-2xl font-bold text-slate-900">
                Monthly Cases Handled
              </span>
              <span className="text-3xl font-extrabold text-blue-600 bg-blue-100 px-6 py-2 rounded-xl">
                {casesPerMonth}
              </span>
            </label>
            
            <div className="relative w-full h-12 flex items-center">
              <input 
                type="range" 
                min="10" 
                max="250" 
                step="5"
                value={casesPerMonth} 
                onChange={(e) => setCasesPerMonth(parseInt(e.target.value))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer outline-none accent-blue-600 hover:accent-purple-500 transition-all z-10"
              />
              {/* Custom Track Fill Overlay (optional, relies on accent-color mainly for ease) */}
            </div>
            <div className="flex justify-between text-sm font-medium text-slate-400 px-2 mt-2">
              <span>10 Cases</span>
              <span>250+ Cases</span>
            </div>
          </div>

          <div className="grid grid-cols-1 mb-8">
             <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center shadow-lg shadow-purple-500/20 transform transition-transform hover:scale-[1.02]">
                <Clock className="h-10 w-10 mx-auto text-blue-200 mb-4 opacity-80" />
                <h4 className="text-lg font-medium text-blue-100 mb-2">Estimated Time Saved / Year</h4>
                <div className="text-5xl md:text-6xl font-extrabold tracking-tight">
                  {yearlyHoursSaved.toLocaleString()} <span className="text-2xl text-blue-200">hrs</span>
                </div>
                <p className="mt-4 text-blue-100 font-medium">Reclaimed for deep legal analysis and client acquisition.</p>
             </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm">
                <DollarSign className="h-8 w-8 mx-auto text-emerald-500 mb-4" />
                <h4 className="text-slate-500 font-semibold mb-2 uppercase tracking-wide text-sm">Opportunity Cost Recouped</h4>
                <div className="text-4xl font-extrabold text-slate-900">
                  ${(yearlySavings / 1000).toFixed(0)}k+
                </div>
                <p className="mt-2 text-sm text-slate-400">Assuming an average $250/hr billable rate mapped to saved hours.</p>
            </div>
            
            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm">
                <TrendingUp className="h-8 w-8 mx-auto text-blue-500 mb-4" />
                <h4 className="text-slate-500 font-semibold mb-2 uppercase tracking-wide text-sm">Efficiency Multiplier</h4>
                <div className="text-4xl font-extrabold text-slate-900">
                  3.0x
                </div>
                <p className="mt-2 text-sm text-slate-400">Average throughput increase per paralegal/partner via automation.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
