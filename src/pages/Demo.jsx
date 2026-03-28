import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import DemoHome from './demo/DemoHome';
import DemoIPLawHome from './demo/DemoIPLawHome';
import DemoPILawHome from './demo/DemoPILawHome';
import FigureConversion from './demo/FigureConversion';
import PatentabilityAnalysis from './demo/PatentabilityAnalysis';
import MedicalContradiction from './demo/MedicalContradiction';
import ReconciliateBills from './demo/ReconciliateBills';
import ClioIntake from './demo/ClioIntake';

const DEMO_VIEWS = {
    home: DemoHome,
    'ip-law': DemoIPLawHome,
    'pi-law': DemoPILawHome,
    figure: FigureConversion,
    patent: PatentabilityAnalysis,
    'medical-contradiction': MedicalContradiction,
    'reconciliate-bills': ReconciliateBills,
    'clio-intake': ClioIntake,
};

export default function Demo() {
    const [view, setView] = useState('home');

    useEffect(() => {
        const prev = document.title;
        document.title = 'Demo | Madison Legal AI';
        return () => { document.title = prev; };
    }, []);

    const ActiveView = DEMO_VIEWS[view] || DemoHome;

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans selection:bg-amber-100 selection:text-amber-900">
            {/* Demo Header */}
            <header className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
                    <button
                        onClick={() => setView('home')}
                        className="flex items-center gap-3 hover:opacity-90 transition-opacity"
                    >
                        <div className="bg-white rounded-lg p-1 flex items-center justify-center">
                            <img src="/favicon.svg" alt="MadisonLegal Logo" className="h-9 w-auto" />
                        </div>
                        <div className="text-left">
                            <h1 className="font-serif text-lg font-bold tracking-wide leading-tight">MadisonLegal</h1>
                            {/* <p className="text-xs text-slate-400 uppercase tracking-wider">AI Workflow Demo</p> */}
                        </div>
                    </button>

                    <Link
                        to="/"
                        className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Home
                    </Link>
                </div>
            </header>

            {/* Demo Banner */}
            <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-center">
                <p className="text-xs text-amber-800 font-medium">
                    🎯 <strong>Demo Mode</strong> — All workflows use sample documents. No real data is processed.
                </p>
            </div>

            {/* Main Content */}
            <main className="flex-1">
                <ActiveView navigate={setView} />
            </main>

            {/* Demo Footer */}
            <footer className="bg-slate-900 text-slate-400 py-8 mt-auto border-t border-slate-800">
                <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm">
                    <p>&copy; {new Date().getFullYear()} MadisonLegal. All rights reserved.</p>
                    <p className="mt-2 md:mt-0 text-amber-500 font-medium">Demo Environment</p>
                </div>
            </footer>
        </div>
    );
}
