import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Bot, Mail, Bell } from "lucide-react";

const STORY_STEPS = [
  {
    time: "8:00 AM",
    title: "New Client Inquiry",
    description: "A prospective client securely submits their case details through your law firm's website. MadisonLegal's active webhooks instantly detect the payload.",
    icon: MessageSquare,
  },
  {
    time: "8:01 AM",
    title: "Intake Automation",
    description: "Our AI engine parses the narrative inquiry, extracts key matter details, and simultaneously auto-creates a new contact and matter in Clio.",
    icon: Bot,
  },
  {
    time: "8:02 AM",
    title: "E-Signature Sent",
    description: "A customized representation agreement is dynamically generated using the firm's standard template and immediately dispatched to the client via DocuSign.",
    icon: Mail,
  },
  {
    time: "8:15 AM",
    title: "Attorney Briefed",
    description: "The assigned partner receives an automated Slack alert containing a pristine case summary, initial conflict-check report, and notification that the client has signed.",
    icon: Bell,
  },
];

const StorySlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const activeStep = STORY_STEPS[currentIndex];
  const ActiveIcon = activeStep.icon;

  return (
    <section className="pt-12 md:pt-16 pb-24 bg-slate-50 text-slate-900 relative overflow-hidden">
      {/* Decorative background glows */}
      <div className="absolute top-1/4 -left-64 w-96 h-96 bg-blue-100/30 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-purple-100/30 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            A Day in the Life
          </h2>
          <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto mb-8">
            Click and drag the timeline to see how MadisonLegal transforms a typical morning at a modern law firm without a single human click.
          </p>
        </div>

        {/* The Timeline Track */}
        <div className="bg-white border border-slate-200 shadow-xl rounded-[2rem] pt-12 pb-16 px-6 md:px-12 mb-12">
          <div className="relative max-w-3xl mx-auto">
            {/* Horizontal Track Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 -translate-y-1/2 z-0"></div>
            
            {/* Playback Points */}
            <div className="relative z-10 flex justify-between items-center">
              {STORY_STEPS.map((step, idx) => {
                const isActive = currentIndex === idx;
                const isPast = idx < currentIndex;
                
                return (
                  <div 
                    key={idx} 
                    onClick={() => setCurrentIndex(idx)}
                    className="relative flex flex-col items-center cursor-pointer group px-4 py-2"
                  >
                    <div 
                      className={`w-6 h-6 md:w-8 md:h-8 rounded-full border-4 transition-all duration-300 z-10 ${
                        isActive 
                          ? "border-blue-600 bg-white scale-125 shadow-[0_0_15px_rgba(37,99,235,0.5)]" 
                          : isPast
                          ? "border-blue-500 bg-blue-100"
                          : "border-slate-300 bg-white group-hover:border-blue-400"
                      }`}
                    ></div>
                    <span 
                      className={`absolute top-10 md:top-12 text-xs md:text-sm font-bold transition-all whitespace-nowrap ${
                        isActive ? "text-blue-700" : "text-slate-500 group-hover:text-slate-800"
                      }`}
                    >
                      {step.time}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active Content Card */}
        <div className="relative min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute w-full max-w-3xl"
            >
              <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 md:p-12 transition-colors shadow-2xl relative w-full group overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-600/5 to-purple-600/5 rounded-bl-full pointer-events-none"></div>

                <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
                  {/* Icon Badge */}
                  <div className="flex-shrink-0">
                    <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20 text-white">
                      <ActiveIcon className="h-10 w-10" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-3">
                      <span className="px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-bold tracking-wider">
                        Step {currentIndex + 1} &middot; {activeStep.time}
                      </span>
                    </div>
                    <h3 className="text-3xl font-extrabold text-slate-900 mb-4">
                      {activeStep.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed text-xl">
                      {activeStep.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default StorySlider;
