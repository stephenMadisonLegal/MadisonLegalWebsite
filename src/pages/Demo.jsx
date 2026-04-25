import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Lock, Eye, EyeOff, Loader2 } from "lucide-react";
import DemoHome from "./demo/DemoHome";
import DemoIPLawHome from "./demo/DemoIPLawHome";
import DemoPILawHome from "./demo/DemoPILawHome";
import DemoAdministrativeHome from "./demo/DemoAdministrativeHome";
import FigureConversion from "./demo/FigureConversion";
import PatentabilityAnalysis from "./demo/PatentabilityAnalysis";
import MedicalContradiction from "./demo/MedicalContradiction";
import ReconciliateBills from "./demo/ReconciliateBills";
import ClioIntake from "./demo/ClioIntake";
import MeetingToClio from "./demo/MeetingToClio";
import PreMeetingSummary from "./demo/PreMeetingSummary";
import { SEO } from "@/components/ui/seo";

const DEMO_VIEWS = {
    home: DemoHome,
    "ip-law": DemoIPLawHome,
    "pi-law": DemoPILawHome,
    administrative: DemoAdministrativeHome,
    figure: FigureConversion,
    patent: PatentabilityAnalysis,
    "medical-contradiction": MedicalContradiction,
    "reconciliate-bills": ReconciliateBills,
    "clio-intake": ClioIntake,
    "meeting-clio": MeetingToClio,
    "pre-meeting-summary": PreMeetingSummary,
};

function DemoLogin({ onSuccess }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!username.trim() || !password.trim()) {
            setError("Please enter both username and password.");
            return;
        }
        setLoading(true);
        setError("");
        try {
            const res = await fetch("https://n8n.madisonlegal.ai/webhook/madisonlegal-demo-login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username: username.trim(), password }),
            });
            if (res.ok) {
                onSuccess();
            } else {
                setError("Invalid username or password. Please try again.");
            }
        } catch {
            setError("Unable to reach the authentication server. Please check your connection.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 50%, #e2e8f0 100%)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "1rem",
                fontFamily: "'Inter', sans-serif",
            }}
        >
            {/* Subtle grid background */}
            <div
                style={{
                    position: "fixed",
                    inset: 0,
                    pointerEvents: "none",
                    backgroundImage: "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.06) 1px, transparent 0)",
                    backgroundSize: "32px 32px",
                }}
            />

            {/* Logo */}
            <div style={{ marginBottom: "2rem", textAlign: "center" }}>
                <div
                    style={{
                        background: "white",
                        borderRadius: "12px",
                        padding: "10px 14px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "12px",
                        marginBottom: "1rem",
                        boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
                        border: "1px solid #e2e8f0",
                    }}
                >
                    <img src="/favicon.svg" alt="MadisonLegal Logo" style={{ height: "36px", width: "auto" }} />
                    <span
                        style={{
                            fontWeight: 700,
                            fontSize: "1.15rem",
                            color: "#0f172a",
                            letterSpacing: "0.02em",
                            fontFamily: "Georgia, serif",
                        }}
                    >
                        MadisonLegal
                    </span>
                </div>
                <p
                    style={{
                        color: "#64748b",
                        fontSize: "0.8rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        fontWeight: 500,
                    }}
                >
                    Demo Access Portal
                </p>
            </div>

            {/* Card */}
            <div
                style={{
                    background: "white",
                    border: "1px solid #e2e8f0",
                    borderRadius: "20px",
                    padding: "2.5rem",
                    width: "100%",
                    maxWidth: "420px",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.10)",
                }}
            >
                {/* Lock icon header */}
                <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
                    <div
                        style={{
                            width: "52px",
                            height: "52px",
                            background: "linear-gradient(135deg, #d97706, #f59e0b)",
                            borderRadius: "14px",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            marginBottom: "1rem",
                            boxShadow: "0 4px 16px rgba(217,119,6,0.35)",
                        }}
                    >
                        <Lock style={{ width: "24px", height: "24px", color: "white" }} />
                    </div>
                    <h2 style={{ margin: 0, color: "#0f172a", fontSize: "1.35rem", fontWeight: 700 }}>
                        Sign In to Demo
                    </h2>
                    <p style={{ margin: "0.35rem 0 0", color: "#64748b", fontSize: "0.875rem" }}>
                        Enter your credentials to access the live demo
                    </p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {/* Username */}
                    <div>
                        <label
                            style={{
                                display: "block",
                                color: "#475569",
                                fontSize: "0.82rem",
                                fontWeight: 600,
                                marginBottom: "0.4rem",
                                letterSpacing: "0.03em",
                            }}
                        >
                            USERNAME
                        </label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => {
                                setUsername(e.target.value);
                                setError("");
                            }}
                            placeholder="Enter username"
                            autoComplete="username"
                            disabled={loading}
                            style={{
                                width: "100%",
                                padding: "0.75rem 1rem",
                                background: "#f8fafc",
                                border: error ? "1px solid #f87171" : "1px solid #cbd5e1",
                                borderRadius: "10px",
                                color: "#0f172a",
                                fontSize: "0.95rem",
                                outline: "none",
                                transition: "border-color 0.2s",
                                boxSizing: "border-box",
                                opacity: loading ? 0.6 : 1,
                            }}
                            onFocus={(e) => {
                                if (!error) e.target.style.borderColor = "#f59e0b";
                            }}
                            onBlur={(e) => {
                                if (!error) e.target.style.borderColor = "#cbd5e1";
                            }}
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label
                            style={{
                                display: "block",
                                color: "#475569",
                                fontSize: "0.82rem",
                                fontWeight: 600,
                                marginBottom: "0.4rem",
                                letterSpacing: "0.03em",
                            }}
                        >
                            PASSWORD
                        </label>
                        <div style={{ position: "relative" }}>
                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    setError("");
                                }}
                                placeholder="Enter password"
                                autoComplete="current-password"
                                disabled={loading}
                                style={{
                                    width: "100%",
                                    padding: "0.75rem 3rem 0.75rem 1rem",
                                    background: "#f8fafc",
                                    border: error ? "1px solid #f87171" : "1px solid #cbd5e1",
                                    borderRadius: "10px",
                                    color: "#0f172a",
                                    fontSize: "0.95rem",
                                    outline: "none",
                                    transition: "border-color 0.2s",
                                    boxSizing: "border-box",
                                    opacity: loading ? 0.6 : 1,
                                }}
                                onFocus={(e) => {
                                    if (!error) e.target.style.borderColor = "#f59e0b";
                                }}
                                onBlur={(e) => {
                                    if (!error) e.target.style.borderColor = "#cbd5e1";
                                }}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((v) => !v)}
                                disabled={loading}
                                style={{
                                    position: "absolute",
                                    right: "0.75rem",
                                    top: "50%",
                                    transform: "translateY(-50%)",
                                    background: "none",
                                    border: "none",
                                    cursor: "pointer",
                                    color: "#64748b",
                                    padding: "0",
                                    display: "flex",
                                    alignItems: "center",
                                }}
                            >
                                {showPassword ? (
                                    <EyeOff style={{ width: "18px", height: "18px" }} />
                                ) : (
                                    <Eye style={{ width: "18px", height: "18px" }} />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Error message */}
                    {error && (
                        <div
                            style={{
                                background: "#fef2f2",
                                border: "1px solid #fecaca",
                                borderRadius: "8px",
                                padding: "0.65rem 0.9rem",
                                color: "#b91c1c",
                                fontSize: "0.84rem",
                                lineHeight: 1.4,
                            }}
                        >
                            {error}
                        </div>
                    )}

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            marginTop: "0.25rem",
                            padding: "0.85rem",
                            background: loading
                                ? "linear-gradient(135deg, #92400e, #b45309)"
                                : "linear-gradient(135deg, #d97706, #f59e0b)",
                            border: "none",
                            borderRadius: "10px",
                            color: "white",
                            fontWeight: 700,
                            fontSize: "0.95rem",
                            cursor: loading ? "not-allowed" : "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "0.5rem",
                            transition: "opacity 0.2s, transform 0.1s",
                            boxShadow: "0 4px 16px rgba(217,119,6,0.3)",
                        }}
                        onMouseEnter={(e) => {
                            if (!loading) e.target.style.opacity = "0.9";
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.opacity = "1";
                        }}
                    >
                        {loading && (
                            <Loader2 style={{ width: "18px", height: "18px", animation: "spin 1s linear infinite" }} />
                        )}
                        {loading ? "Signing in…" : "Sign In"}
                    </button>

                    {/* Request Demo link */}
                    <p
                        style={{
                            marginTop: "1.5rem",
                            textAlign: "center",
                            fontSize: "0.875rem",
                            color: "#64748b",
                            margin: "1.5rem 0 0",
                        }}
                    >
                        Don't have a login?{" "}
                        <Link
                            to="/book-a-demo"
                            style={{
                                color: "#d97706",
                                fontWeight: 600,
                                textDecoration: "none",
                                transition: "color 0.2s",
                            }}
                            onMouseEnter={(e) => (e.target.style.color = "#b45309")}
                            onMouseLeave={(e) => (e.target.style.color = "#d97706")}
                        >
                            Request a demo here
                        </Link>
                    </p>
                </form>
            </div>

            {/* Back link */}
            <Link
                to="/"
                style={{
                    marginTop: "1.75rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    color: "#64748b",
                    textDecoration: "none",
                    fontSize: "0.85rem",
                    transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#0f172a")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#64748b")}
            >
                <ArrowLeft style={{ width: "14px", height: "14px" }} />
                Back to MadisonLegal
            </Link>

            <style>{`
                @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                input::placeholder { color: #94a3b8; }
            `}</style>
        </div>
    );
}

export default function Demo() {
    const [authenticated, setAuthenticated] = useState(() => {
        return sessionStorage.getItem("madison_demo_auth") === "true";
    });
    const [view, setView] = useState("home");

    useEffect(() => {
        const prev = document.title;
        document.title = "Demo | Madison Legal AI";
        return () => {
            document.title = prev;
        };
    }, []);

    if (!authenticated) {
        return (
            <DemoLogin
                onSuccess={() => {
                    sessionStorage.setItem("madison_demo_auth", "true");
                    setAuthenticated(true);
                }}
            />
        );
    }

    const ActiveView = DEMO_VIEWS[view] || DemoHome;

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans selection:bg-amber-100 selection:text-amber-900">
            <SEO
                title="Interactive Demo | MadisonLegal AI Workflows"
                description="Experience the power of MadisonLegal's AI automation. Explore real-world legal workflows for IP law, personal injury, and firm-wide efficiency."
            />
            {/* Demo Header */}
            <header className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
                    <button
                        onClick={() => setView("home")}
                        className="flex items-center gap-3 hover:opacity-90 transition-opacity"
                    >
                        <div className="bg-white rounded-lg p-1 flex items-center justify-center">
                            <img src="/favicon.svg" alt="MadisonLegal Logo" className="h-9 w-auto" />
                        </div>
                        <div className="text-left">
                            <h1 className="font-serif text-lg font-bold tracking-wide leading-tight">MadisonLegal</h1>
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
