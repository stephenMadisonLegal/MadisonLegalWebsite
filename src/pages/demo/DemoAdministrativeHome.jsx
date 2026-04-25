import React from "react";
import { Activity, ArrowLeft, Briefcase } from "lucide-react";

const DemoAdministrativeHome = ({ navigate }) => (
    <div className="max-w-6xl mx-auto px-4 py-12 animate-fade-in">
        <div className="mb-8">
            <button
                onClick={() => navigate("home")}
                className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
            >
                <ArrowLeft className="w-5 h-5" />
                Back to Practices
            </button>
        </div>

        <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-800 mb-6">Administrative Workflows</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Streamline administrative tasks with our automated pipelines.
            </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto justify-center">
            {/* Meeting to Clio */}
            <div
                onClick={() => navigate("meeting-clio")}
                className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl border border-slate-200 transition-all duration-300 cursor-pointer flex flex-col items-center text-center"
            >
                <div className="w-20 h-20 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Briefcase className="w-10 h-10 text-emerald-700" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-slate-800 mb-3">Meeting to Clio</h3>
                <p className="text-slate-600 mb-6">
                    Process meeting transcriptions into Google Sheets and Google Docs.
                </p>
                <span className="text-emerald-700 font-semibold flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                    Begin Workflow &rarr;
                </span>
            </div>

            {/* Pre-Meeting Summary */}
            <div
                onClick={() => navigate("pre-meeting-summary")}
                className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl border border-slate-200 transition-all duration-300 cursor-pointer flex flex-col items-center text-center"
            >
                <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Activity className="w-10 h-10 text-blue-700" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-slate-800 mb-3">Pre-Meeting Summary</h3>
                <p className="text-slate-600 mb-6">
                    Generate automated client briefings using existing Clio matter data.
                </p>
                <span className="text-blue-700 font-semibold flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                    View Demo &rarr;
                </span>
            </div>
        </div>
    </div>
);

export default DemoAdministrativeHome;
