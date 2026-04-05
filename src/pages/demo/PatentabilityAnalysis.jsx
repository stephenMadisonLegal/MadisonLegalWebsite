import React, { useState, useEffect } from 'react';
import { ChevronLeft, Loader2, FileText, Download, Upload } from 'lucide-react';
import Button from './components/Button';

const INPUT_URL = '/demo-assets/patentability-input.pdf';
const OUTPUT_URL = '/demo-assets/patentability-output.html';

const PatentabilityAnalysis = ({ navigate }) => {
    const [step, setStep] = useState('upload'); // upload | processing | results
    const [htmlReport, setHtmlReport] = useState('');

    const handleUpload = async () => {
        setStep('processing');
        // Fetch the canned HTML output in parallel with the fake delay
        const [html] = await Promise.all([
            fetch(OUTPUT_URL).then(r => r.text()),
            new Promise(resolve => setTimeout(resolve, 3000))
        ]);
        setHtmlReport(html);
        setStep('results');
    };

    const handleExportPdf = () => {
        const iframe = document.getElementById('patent-report-iframe');
        if (!iframe) return;
        // Open in a new window for printing as PDF
        const win = iframe.contentWindow;
        if (win) {
            win.focus();
            win.print();
        }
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

            <div className="bg-white rounded-xl shadow-lg border border-slate-200 min-h-[600px] flex flex-col">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                    <div>
                        <h2 className="font-serif text-2xl font-bold text-slate-800">Patentability Analysis</h2>
                        <p className="text-sm text-slate-500">Invention Disclosure Form (IDF) Assessment</p>
                    </div>
                </div>

                <div className="p-8 flex-1">
                    {/* UPLOAD STEP — PDF preview + Upload button */}
                    {step === 'upload' && (
                        <div className="h-full flex flex-col items-center gap-6">
                            <div className="w-full flex-1 flex flex-col">
                                <p className="text-sm font-medium text-slate-600 mb-3 flex items-center gap-2">
                                    <FileText className="w-4 h-4" /> Input Document
                                </p>
                                <iframe
                                    src={INPUT_URL}
                                    title="IDF Preview"
                                    className="w-full flex-1 min-h-[480px] rounded-xl border border-slate-200 bg-slate-50"
                                    style={{ minHeight: '480px' }}
                                />
                            </div>
                            <Button onClick={handleUpload} className="w-full sm:w-auto px-10">
                                <Upload className="w-5 h-5" /> Upload
                            </Button>
                            <p className="text-xs text-slate-400">All uploads are encrypted and processed via SOC2 compliant servers.</p>
                        </div>
                    )}

                    {/* PROCESSING STEP */}
                    {step === 'processing' && (
                        <div className="h-full flex flex-col items-center justify-center text-center">
                            <Loader2 className="w-16 h-16 text-slate-800 animate-spin mb-6" />
                            <h3 className="text-2xl font-serif text-slate-800 mb-2">Analyzing Claims</h3>
                            <p className="text-slate-500">Cross-referencing USPTO & WIPO databases…</p>
                            <div className="w-64 h-2 bg-slate-100 rounded-full mt-8 overflow-hidden">
                                <div className="h-full bg-amber-500 animate-pulse rounded-full w-2/3" />
                            </div>
                        </div>
                    )}

                    {/* RESULTS STEP */}
                    {step === 'results' && (
                        <div className="animate-in fade-in slide-in-from-bottom-4">
                            <div className="flex justify-end mb-4 gap-2 flex-wrap">
                                <Button onClick={handleExportPdf} variant="outline" className="text-sm py-1 flex items-center gap-2">
                                    <Download className="w-4 h-4" /> Export PDF
                                </Button>
                                <Button onClick={() => setStep('upload')} variant="primary" className="text-sm py-1">
                                    New Analysis
                                </Button>
                                <Button onClick={() => navigate('ip-law')} variant="outline" className="text-sm py-1">
                                    Return to Dashboard
                                </Button>
                            </div>
                            <div className="bg-white border border-slate-200 shadow-sm mx-auto max-w-3xl overflow-hidden min-h-[800px]">
                                <iframe
                                    id="patent-report-iframe"
                                    title="Patentability Report"
                                    className="w-full border-none pointer-events-auto"
                                    style={{ minHeight: '800px' }}
                                    srcDoc={htmlReport}
                                    onLoad={(e) => {
                                        const iframe = e.target;
                                        try {
                                            const doc = iframe.contentDocument || iframe.contentWindow.document;
                                            doc.body.style.margin = '0';
                                            doc.body.style.padding = '32px';
                                            iframe.style.height = doc.documentElement.scrollHeight + 'px';
                                        } catch (err) { }
                                    }}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PatentabilityAnalysis;
