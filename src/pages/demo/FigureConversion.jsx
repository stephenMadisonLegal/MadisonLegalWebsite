import React, { useState } from 'react';
import { CheckCircle, XCircle, ChevronLeft, Loader2, FileImage, Download, Upload } from 'lucide-react';
import Button from './components/Button';

const INPUT_URL = '/demo-assets/figure-input.jpg';

// Alternating outputs and their paired disapproval feedback text
const CYCLES = [
    {
        outputUrl: '/demo-assets/figure-output.png',
        disapproveFeedback: 'Remove Shading and Add Numbers to Text',
    },
    {
        outputUrl: '/demo-assets/figure-output2.png',
        disapproveFeedback: 'Add Shading Back and Remove Numbers from Text',
    },
];

const FigureConversion = ({ navigate }) => {
    const [step, setStep] = useState('upload'); // upload | processing | review | success
    const [cycleIndex, setCycleIndex] = useState(0);
    const [showFeedback, setShowFeedback] = useState(false);

    const currentCycle = CYCLES[cycleIndex];

    // ── Upload → 3s loading → review ──────────────────────────────────────────
    const handleUpload = async () => {
        setStep('processing');
        await new Promise(resolve => setTimeout(resolve, 3000));
        setCycleIndex(0);
        setShowFeedback(false);
        setStep('review');
    };

    // ── Approve → success ─────────────────────────────────────────────────────
    const handleApprove = () => {
        setStep('success');
    };

    // ── Disapprove submit → 3s loading → review (next cycle) ─────────────────
    const handleDisapproveSubmit = async () => {
        setStep('processing');
        setShowFeedback(false);
        await new Promise(resolve => setTimeout(resolve, 3000));
        // Toggle between cycle 0 and 1
        setCycleIndex(prev => (prev + 1) % CYCLES.length);
        setStep('review');
    };

    // ── Download current output ───────────────────────────────────────────────
    const downloadImage = () => {
        const link = document.createElement('a');
        link.href = currentCycle.outputUrl;
        link.download = `converted-figure-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const resetAll = () => {
        setStep('upload');
        setCycleIndex(0);
        setShowFeedback(false);
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
            <Button
                variant="outline"
                onClick={() => navigate('ip-law')}
                className="mb-8 border-none px-0 hover:bg-transparent justify-start"
            >
                <ChevronLeft className="w-5 h-5" /> Back to IP Law
            </Button>

            <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                {/* Card Header */}
                <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                    <div>
                        <h2 className="font-serif text-2xl font-bold text-slate-800">Figure Conversion</h2>
                        <p className="text-sm text-slate-500">Transform sketches into compliant patent figures</p>
                    </div>
                    {step !== 'upload' && step !== 'success' && (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 uppercase tracking-wide">
                            {step === 'processing' ? 'Processing' : 'Review Required'}
                        </span>
                    )}
                </div>

                <div className="p-8">
                    {/* ── UPLOAD STEP ── */}
                    {step === 'upload' && (
                        <div className="flex flex-col items-center gap-6">
                            <div className="w-full">
                                <p className="text-sm font-medium text-slate-600 mb-3 flex items-center gap-2">
                                    <FileImage className="w-4 h-4" /> Input Document
                                </p>
                                <div className="w-full max-h-[420px] bg-slate-100 rounded-xl border border-slate-200 overflow-hidden flex items-center justify-center">
                                    <img
                                        src={INPUT_URL}
                                        alt="Input Figure"
                                        className="w-full max-h-[420px] object-contain"
                                    />
                                </div>
                            </div>
                            <Button onClick={handleUpload} className="w-full sm:w-auto px-10">
                                <Upload className="w-5 h-5" /> Upload
                            </Button>
                            <p className="text-xs text-slate-400">All uploads are encrypted and processed via SOC2 compliant servers.</p>
                        </div>
                    )}

                    {/* ── PROCESSING STEP ── */}
                    {step === 'processing' && (
                        <div className="py-20 flex flex-col items-center justify-center text-center">
                            <Loader2 className="w-12 h-12 text-amber-600 animate-spin mb-4" />
                            <h3 className="text-xl font-medium text-slate-800">AI Processing Active</h3>
                            <p className="text-slate-500 max-w-md mt-2">
                                Analyzing image structure and generating vector-compliant output…
                            </p>
                        </div>
                    )}

                    {/* ── REVIEW STEP ── */}
                    {step === 'review' && (
                        <div className="space-y-8">
                            {/* Side-by-side comparison */}
                            <div className="grid md:grid-cols-2 gap-8">
                                <div>
                                    <h4 className="font-semibold text-slate-700 mb-3">Original Upload</h4>
                                    <div className="w-full h-[375px] bg-slate-100 rounded-lg flex items-center justify-center border border-slate-200 overflow-hidden">
                                        <img src={INPUT_URL} alt="Original Upload" className="w-full h-full object-contain" />
                                    </div>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-amber-700 mb-3 flex items-center gap-2">
                                        <CheckCircle className="w-4 h-4" /> AI Generated Result
                                    </h4>
                                    <div className="w-full h-[375px] bg-slate-100 rounded-lg flex items-center justify-center border border-slate-200 overflow-hidden">
                                        <img
                                            src={currentCycle.outputUrl}
                                            alt="Generated"
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* QA Panel */}
                            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                                <h4 className="font-serif font-bold text-slate-800 mb-4">Quality Assurance</h4>

                                {showFeedback ? (
                                    /* Feedback form — read-only pre-filled reason */
                                    <div className="animate-in fade-in slide-in-from-top-2">
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            Reason for Disapproval
                                        </label>
                                        <textarea
                                            readOnly
                                            value={currentCycle.disapproveFeedback}
                                            className="w-full p-3 border border-slate-200 rounded-lg bg-slate-100 text-slate-600 cursor-not-allowed h-24 resize-none"
                                        />
                                        <div className="flex gap-4 mt-4 justify-end">
                                            <Button variant="outline" onClick={() => setShowFeedback(false)}>
                                                Cancel
                                            </Button>
                                            <Button variant="danger" onClick={handleDisapproveSubmit}>
                                                Submit Feedback
                                            </Button>
                                        </div>
                                    </div>
                                ) : (
                                    /* Approve / Disapprove buttons */
                                    <div className="flex flex-col md:flex-row gap-4 justify-center">
                                        <Button variant="success" className="w-full md:w-auto" onClick={handleApprove}>
                                            <CheckCircle className="w-5 h-5" /> Approve Figure
                                        </Button>
                                        <Button variant="danger" className="w-full md:w-auto" onClick={() => setShowFeedback(true)}>
                                            <XCircle className="w-5 h-5" /> Disapprove
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* ── SUCCESS STEP ── */}
                    {step === 'success' && (
                        <div className="text-center py-12">
                            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-serif font-bold text-slate-800 mb-2">Workflow Complete</h3>
                            <p className="text-slate-600 mb-8">
                                Your feedback has been recorded and the final assets have been routed to the client folder.
                            </p>

                            <div className="mb-8 max-w-lg mx-auto">
                                <img
                                    src={currentCycle.outputUrl}
                                    alt="Final Generated Figure"
                                    className="rounded-lg shadow-md border border-slate-200 w-full"
                                />
                            </div>

                            <div className="flex justify-center gap-4 flex-wrap">
                                <Button variant="outline" onClick={resetAll}>
                                    Process Another Figure
                                </Button>
                                <Button onClick={downloadImage} className="flex items-center gap-2">
                                    <Download className="w-4 h-4" /> Download Figure
                                </Button>
                                <Button variant="outline" onClick={() => navigate('ip-law')}>
                                    Return to Dashboard
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FigureConversion;
