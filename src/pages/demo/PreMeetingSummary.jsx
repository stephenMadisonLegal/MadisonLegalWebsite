import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Loader2, Sparkles, Database, X } from 'lucide-react';
import Button from './components/Button';

const PRE_MEETING_IMAGES = [
    { src: "/demo-assets/clio/matter-output.png", alt: "Matter Details", label: "Matter Details" },
    { src: "/demo-assets/clio/contact_notes.png", alt: "Contact Notes", label: "Contact Notes" }
];

const PRE_MEETING_JSON = {
    response: {
        response_type: "dynamic_ui",
        components: [
            {
                type: "html",
                content: "<div class=\"bg-white border border-slate-200 rounded-xl p-8 shadow-sm flex flex-col gap-6\">\n  <h1 class=\"text-center font-serif font-bold text-slate-800 text-3xl\">Pre-Meeting Summary</h1>\n\n  <section class=\"flex flex-col gap-4\">\n    <h2 class=\"text-xl font-semibold border-b border-slate-200 pb-2 text-slate-800\">Client Status</h2>\n    \n    <details class=\"bg-slate-50 border border-slate-200 rounded-lg p-4\">\n      <summary class=\"cursor-pointer list-none font-medium outline-none text-slate-700 hover:text-blue-600 transition-colors\">\n        00001-Doe | Open | Unbilled: $17,062.50 | Trust: $0.00\n      </summary>\n      <div class=\"ml-4 mt-3 flex flex-col gap-2 border-l-2 border-slate-200 pl-4\">\n        <details>\n          <summary class=\"cursor-pointer list-none text-sm text-slate-500 outline-none hover:text-blue-600 transition-colors\">\n            Defend Law Suit | Due: 2026-04-30 | Status: pending\n          </summary>\n        </details>\n      </div>\n    </details>\n\n    <details class=\"bg-slate-50 border border-slate-200 rounded-lg p-4\">\n      <summary class=\"cursor-pointer list-none font-medium outline-none text-slate-700 hover:text-blue-600 transition-colors\">\n        00002-Doe | Open | Unbilled: $693.00 | Trust: $0.00\n      </summary>\n      <div class=\"ml-4 mt-3 flex flex-col gap-2 border-l-2 border-slate-200 pl-4\">\n        <details>\n          <summary class=\"cursor-pointer list-none text-sm text-slate-500 outline-none hover:text-blue-600 transition-colors\">\n            Task1 | Due: 2026-04-30 | Status: pending\n          </summary>\n        </details>\n        <details>\n          <summary class=\"cursor-pointer list-none text-sm text-slate-500 outline-none hover:text-blue-600 transition-colors\">\n            Task2 | Due: 2026-05-13 | Status: pending\n          </summary>\n        </details>\n      </div>\n    </details>\n  </section>\n\n  <section class=\"flex flex-col gap-4 mt-4\">\n    <h2 class=\"text-xl font-semibold border-b border-slate-200 pb-2 text-slate-800\">About the Client</h2>\n    \n    <div class=\"flex flex-col gap-3\">\n      <details class=\"bg-slate-50 border border-slate-200 rounded-lg p-4\">\n        <summary class=\"cursor-pointer list-none font-medium outline-none text-slate-700 hover:text-blue-600 transition-colors\">\n          Engagement Letter - 2026-04-18\n        </summary>\n        <p class=\"mt-2 text-slate-600 text-sm leading-relaxed\">Traveling To Japan On 2026-05-18 To Decompress.</p>\n      </details>\n\n      <details class=\"bg-slate-50 border border-slate-200 rounded-lg p-4\">\n        <summary class=\"cursor-pointer list-none font-medium outline-none text-slate-700 hover:text-blue-600 transition-colors\">\n          Engagement Letter - 2026-04-18\n        </summary>\n        <p class=\"mt-2 text-slate-600 text-sm leading-relaxed\">Exhausted By The Administrative Side Of The Startup.</p>\n      </details>\n\n      <details class=\"bg-slate-50 border border-slate-200 rounded-lg p-4\">\n        <summary class=\"cursor-pointer list-none font-medium outline-none text-slate-700 hover:text-blue-600 transition-colors\">\n          Engagement Letter - 2026-04-18\n        </summary>\n        <p class=\"mt-2 text-slate-600 text-sm leading-relaxed\">Loves Sushi And Plans To Not Look At Phone For Ten Days During Vacation.</p>\n      </details>\n\n      <details class=\"bg-slate-50 border border-slate-200 rounded-lg p-4\">\n        <summary class=\"cursor-pointer list-none font-medium outline-none text-slate-700 hover:text-blue-600 transition-colors\">\n          Engagement Letter - 2026-04-18\n        </summary>\n        <p class=\"mt-2 text-slate-600 text-sm leading-relaxed\">Does Not Ever Want To Hear About Anyone's Divorce; It Kills His Mood.</p>\n      </details>\n    </div>\n\n    <p class=\"leading-relaxed mt-4 text-sm text-slate-700 bg-amber-50 p-4 border border-amber-200 rounded-lg\">\n      John Doe is highly fatigued by the administrative burdens of launching his startup and desperately needs a mental reset, which he plans to achieve by completely unplugging during a trip to Japan starting May 18. He has an extreme aversion to discussing stressful personal fallouts, specifically anything related to divorce, so conversations should remain positive and strictly focused on business progression. Overall, interactions should be straightforward and informal, ideally leaning into his interests like sushi or technology.\n    </p>\n  </section>\n\n  <section class=\"flex flex-col gap-4 mt-4\">\n    <h2 class=\"text-xl font-semibold border-b border-slate-200 pb-2 text-slate-800\">Need to Knows - Meeting</h2>\n    \n    <p class=\"leading-relaxed text-sm text-slate-700\">\n      The firm is tracking perfectly against the critical April 30 deadline to finalize the Multi-Member Operating Agreement for Acme Innovations LLC, but the financial status requires immediate attention. Across both matters, the client has accrued $17,755.50 in unbilled time with completely depleted trust accounts ($0.00). Given John's explicit hatred for \"surprise bills\" and his impending May 18 vacation where he plans to be entirely unreachable, this meeting must proactively address the outstanding balances, demonstrate the \"airtight\" founder protections within the newly drafted agreement, and finalize all required sign-offs before he travels.\n    </p>\n    \n    <ul class=\"list-disc pl-5 space-y-3 text-sm leading-relaxed text-slate-700 mt-2\">\n      <li class=\"leading-relaxed\">\n        <strong>Address Unbilled Work & Trust Balance:</strong> Transparently review the $17,062.50 (Matter 1) and $693.00 (Matter 2) unbilled amounts. Explain the upcoming working retainer replenishment mechanics so he is not surprised by credit card charges.\n      </li>\n      <li class=\"leading-relaxed\">\n        <strong>Airtight Separation Clauses:</strong> Walk through the Multi-Member Operating Agreement specifically highlighting how it effectively prevents a messy \"business divorce\" between him and co-founder Jane Smith.\n      </li>\n      <li class=\"leading-relaxed\">\n        <strong>Jane Smith's Execution Strategy:</strong> Confirm whether Jane Smith will be executing the operating agreement as-is or if she will be retaining independent legal counsel prior to the April 30 deadline.\n      </li>\n      <li class=\"leading-relaxed\">\n        <strong>April 30 Deadlines & Status Updates:</strong> Provide a direct update on the \"Defend Law Suit\" task and \"Task1,\" both of which are currently pending and share the critical April 30 due date.\n      </li>\n      <li class=\"leading-relaxed\">\n        <strong>Vacation Contingencies:</strong> Ensure all signature requirements, interim updates, and administrative approvals are fully resolved before his May 18 departure so he can genuinely decompress without phone interruptions.\n      </li>\n    </ul>\n  </section>\n</div>"
            },
            {
                type: "button_group",
                buttons: [
                    {
                        label: "Prepare for Another Meeting",
                        variant: "outline",
                        action: "reset"
                    }
                ]
            }
        ]
    }
};

const PreMeetingSummary = ({ navigate }) => {
    const [step, setStep] = useState('setup'); // setup | processing | results
    const [selectedImageIdx, setSelectedImageIdx] = useState(null);

    const handleGenerate = async () => {
        setStep('processing');
        await new Promise(resolve => setTimeout(resolve, 3000));
        setStep('results');
    };

    const handleAction = (action) => {
        if (action === 'reset') {
            setStep('setup');
        }
    };

    const renderDynamicUI = (payload) => {
        return (
            <div className="space-y-8 animate-in fade-in">
                {payload.response.components.map((comp, idx) => {
                    if (comp.type === 'html') {
                        return <div key={idx} dangerouslySetInnerHTML={{ __html: comp.content }}></div>;
                    }
                    if (comp.type === 'button_group') {
                        return (
                            <div key={idx} className="flex flex-col sm:flex-row justify-center gap-4 pt-4 mt-6 border-t border-slate-100">
                                {comp.buttons.map((btn, bidx) => (
                                    <Button 
                                        key={bidx} 
                                        variant={btn.variant === 'danger' ? 'outline' : 'primary'} 
                                        onClick={() => handleAction(btn.action)}
                                    >
                                        {btn.label}
                                    </Button>
                                ))}
                            </div>
                        );
                    }
                    return null;
                })}
            </div>
        );
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
            <Button
                variant="outline"
                onClick={() => navigate('administrative')}
                className="mb-8 border-none px-0 hover:bg-transparent justify-start"
            >
                <ChevronLeft className="w-5 h-5" /> Back to Administrative
            </Button>

            <div className="bg-white rounded-xl shadow-lg border border-slate-200 min-h-[600px] flex flex-col">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                    <div>
                        <h2 className="font-serif text-2xl font-bold text-slate-800">Pre-Meeting Summary</h2>
                        <p className="text-sm text-slate-500">Automated client briefing generation</p>
                    </div>
                </div>

                <div className="p-8 flex-1">
                    {/* SETUP STEP */}
                    {step === 'setup' && (
                        <div className="h-full flex flex-col gap-8 animate-in fade-in">
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Select Client</label>
                                <select 
                                    className="w-full max-w-md p-3 rounded-lg border border-slate-300 bg-white text-slate-800 font-medium shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                                    disabled
                                >
                                    <option>John Doe</option>
                                </select>
                            </div>

                            <div className="flex flex-col gap-4">
                                <label className="text-sm font-semibold text-slate-700 uppercase tracking-wide flex items-center gap-2">
                                    <Database className="w-4 h-4 text-blue-600" /> Existing Clio Data
                                </label>
                                <p className="text-sm text-slate-500 -mt-2">This data already exists in Clio matters and will be analyzed.</p>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                                    {PRE_MEETING_IMAGES.map((img, idx) => (
                                        <div key={idx} className="flex flex-col gap-2">
                                            <div 
                                                className="relative group rounded-xl overflow-hidden border border-slate-200 shadow-sm cursor-pointer"
                                                onClick={() => setSelectedImageIdx(idx)}
                                            >
                                                <img src={img.src} alt={img.alt} className="w-full h-auto object-cover" />
                                                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors"></div>
                                            </div>
                                            <p className="text-xs text-center text-slate-500 font-medium">{img.label}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-8 flex justify-center pt-8 border-t border-slate-100">
                                <Button onClick={handleGenerate} className="w-full sm:w-auto px-10 py-3 text-lg flex items-center gap-2 shadow-md hover:shadow-lg transition-all" variant="primary">
                                    <Sparkles className="w-5 h-5" /> Generate Pre-Meeting Summary
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* PROCESSING STEP */}
                    {step === 'processing' && (
                        <div className="h-full flex flex-col items-center justify-center text-center py-20 animate-in fade-in">
                            <Loader2 className="w-16 h-16 text-slate-800 animate-spin mb-6" />
                            <h3 className="text-2xl font-serif text-slate-800 mb-2">Analyzing Clio Data</h3>
                            <p className="text-slate-500">Cross-referencing matters, notes, and tasks…</p>
                            <div className="w-64 h-2 bg-slate-100 rounded-full mt-8 overflow-hidden">
                                <div className="h-full bg-blue-500 animate-pulse rounded-full w-2/3" />
                            </div>
                        </div>
                    )}

                    {/* RESULTS STEP */}
                    {step === 'results' && renderDynamicUI(PRE_MEETING_JSON)}
                </div>
            </div>

            {/* IMAGE MODAL */}
            {selectedImageIdx !== null && (
                <div 
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm animate-in fade-in p-4 sm:p-8"
                    onClick={() => setSelectedImageIdx(null)}
                >
                    <button 
                        className="absolute top-6 right-6 text-white hover:text-slate-300 transition-colors p-2"
                        onClick={() => setSelectedImageIdx(null)}
                    >
                        <X className="w-8 h-8" />
                    </button>
                    
                    <button 
                        className="absolute left-4 sm:left-12 text-white hover:text-slate-300 transition-colors p-2"
                        onClick={(e) => {
                            e.stopPropagation();
                            setSelectedImageIdx(prev => (prev === 0 ? PRE_MEETING_IMAGES.length - 1 : prev - 1));
                        }}
                    >
                        <ChevronLeft className="w-12 h-12" />
                    </button>

                    <div className="relative max-w-6xl max-h-full w-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
                        <img 
                            src={PRE_MEETING_IMAGES[selectedImageIdx].src} 
                            alt={PRE_MEETING_IMAGES[selectedImageIdx].alt} 
                            className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
                        />
                    </div>

                    <button 
                        className="absolute right-4 sm:right-12 text-white hover:text-slate-300 transition-colors p-2"
                        onClick={(e) => {
                            e.stopPropagation();
                            setSelectedImageIdx(prev => (prev === PRE_MEETING_IMAGES.length - 1 ? 0 : prev + 1));
                        }}
                    >
                        <ChevronRight className="w-12 h-12" />
                    </button>
                </div>
            )}
        </div>
    );
};

export default PreMeetingSummary;
