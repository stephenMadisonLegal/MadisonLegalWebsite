import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Check, ChevronDown } from "lucide-react";

function CustomSelect({ options, value, onChange, placeholder, disabled, renderOption, renderSelected }) {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef(null);

    useEffect(() => {
        const handleOutsideClick = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleOutsideClick);
        return () => document.removeEventListener("mousedown", handleOutsideClick);
    }, []);

    const handleSelect = (val) => {
        onChange(val);
        setIsOpen(false);
    };

    const selectedOption = options.find((o) => o.value === value);

    return (
        <div className="relative w-full text-left" ref={containerRef}>
            <button
                type="button"
                disabled={disabled}
                className={`flex w-full items-center justify-between rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm hover:bg-slate-50 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors cursor-default ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="truncate text-left flex-1 mr-2">
                    {selectedOption ? (
                        renderSelected ? (
                            renderSelected(selectedOption)
                        ) : (
                            selectedOption.label
                        )
                    ) : (
                        <span className="text-slate-500 font-normal">{placeholder}</span>
                    )}
                </div>
                <ChevronDown className="h-4 w-4 opacity-50 shrink-0" />
            </button>

            {isOpen && !disabled && (
                <div className="absolute z-[100] mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-xl border border-slate-100 ring-1 ring-black ring-opacity-5 sm:text-sm">
                    {options.length === 0 ? (
                        <div className="relative cursor-default select-none py-2 px-3 text-slate-500">
                            Loading or no options found.
                        </div>
                    ) : (
                        options.map((opt) => (
                            <div
                                key={opt.value}
                                className={`relative cursor-pointer select-none py-2 pl-3 pr-9 transition-colors ${opt.value === value ? "bg-slate-50 text-blue-900" : "text-slate-900 hover:bg-slate-100"}`}
                                onClick={() => handleSelect(opt.value)}
                            >
                                {renderOption ? (
                                    renderOption(opt)
                                ) : (
                                    <span className={opt.value === value ? "font-semibold" : "font-normal"}>
                                        {opt.label}
                                    </span>
                                )}
                                {opt.value === value && (
                                    <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-blue-600">
                                        <Check className="h-4 w-4" />
                                    </span>
                                )}
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
}

if (typeof window !== "undefined" && window.START_TIME_MIN === undefined) {
    window.START_TIME_MIN = 0; // Testing variable: start clock at X minutes. Access via console.
}

export default function PrivateWealthClock() {
    const [users, setUsers] = useState([]);
    const [matters, setMatters] = useState([]);

    const [selectedUser, setSelectedUser] = useState("");
    const [selectedMatter, setSelectedMatter] = useState("");
    const [note, setNote] = useState("");

    const [isClockedIn, setIsClockedIn] = useState(false);
    const [clockInTime, setClockInTime] = useState(null);
    const [clockOutTime, setClockOutTime] = useState(null);
    const [elapsedMs, setElapsedMs] = useState(window.START_TIME_MIN * 60 * 1000);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [submitError, setSubmitError] = useState("");

    const timerRef = useRef(null);

    // Fetch users and matters on mount
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [usersRes, mattersRes] = await Promise.all([
                    fetch("https://n8n.madisonlegal.ai/webhook/clio-firm-users"),
                    fetch("https://n8n.madisonlegal.ai/webhook/clio-matters"),
                ]);

                if (usersRes.ok) {
                    const usersData = await usersRes.json();
                    // Handle array of {data: {...}} or flat array or {data: []}
                    let extractedUsers = [];
                    if (Array.isArray(usersData)) {
                        extractedUsers = usersData.map((item) => (item.data ? item.data : item));
                    } else if (usersData && usersData.data) {
                        extractedUsers = usersData.data;
                    }
                    setUsers(extractedUsers);
                }

                if (mattersRes.ok) {
                    const mattersData = await mattersRes.json();
                    let extractedMatters = [];
                    if (Array.isArray(mattersData)) {
                        extractedMatters = mattersData.map((item) => (item.data ? item.data : item));
                    } else if (mattersData && mattersData.data) {
                        extractedMatters = mattersData.data;
                    }
                    setMatters(extractedMatters);
                }
            } catch (error) {
                console.error("Failed to fetch data", error);
            }
        };
        fetchData();
    }, []);

    // Timer logic
    useEffect(() => {
        if (isClockedIn) {
            timerRef.current = setInterval(() => {
                setElapsedMs(Date.now() - clockInTime + window.START_TIME_MIN * 60 * 1000);
            }, 100);
        } else {
            clearInterval(timerRef.current);
        }
        return () => clearInterval(timerRef.current);
    }, [isClockedIn, clockInTime]);

    const handleClockIn = () => {
        setIsClockedIn(true);
        setClockInTime(Date.now());
        setClockOutTime(null);
        setElapsedMs(window.START_TIME_MIN * 60 * 1000);
        setSubmitSuccess(false);
        setSubmitError("");
    };

    const handleClockOut = () => {
        setIsClockedIn(false);
        setClockOutTime(Date.now());
    };

    const calculateHours = (ms) => {
        const hours = ms / (1000 * 60 * 60);
        return Math.round(hours * 10) / 10;
    };

    const formatTime = (ms) => {
        const totalSeconds = Math.floor(ms / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        const milliseconds = ms % 1000;

        return `${hours.toString().padStart(2, "0")}:${minutes
            .toString()
            .padStart(2, "0")}:${seconds.toString().padStart(2, "0")} ${milliseconds.toString().padStart(3, "0")}`;
    };

    const handleSubmit = async () => {
        if (!selectedUser || !selectedMatter || !clockInTime || !clockOutTime) {
            setSubmitError("Please ensure you have selected a user, a matter, and have clocked in and out.");
            return;
        }

        setIsSubmitting(true);
        setSubmitError("");
        setSubmitSuccess(false);

        const totalHours = calculateHours(elapsedMs);

        const payload = {
            note: note.trim() || "",
            num_hours: totalHours,
            user_id: selectedUser,
            matter_id: selectedMatter,
        };

        try {
            const response = await fetch("https://n8n.madisonlegal.ai/webhook/clio-time-activity", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            if (response.ok) {
                setSubmitSuccess(true);
                // Reset state
                setIsClockedIn(false);
                setClockInTime(null);
                setClockOutTime(null);
                setElapsedMs(window.START_TIME_MIN * 60 * 1000);
                setNote("");
            } else {
                setSubmitError("Failed to submit time. Please try again.");
            }
        } catch (error) {
            console.error("Submit error:", error);
            setSubmitError("An error occurred. Please check your network and try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const canSubmit = !isClockedIn && clockOutTime !== null && selectedUser && selectedMatter && elapsedMs > 0;

    const userOptions = users.map((u) => ({
        value: u.id,
        label: u.name || u.display_name || u.email || `User ${u.id}`,
    }));

    const matterOptions = matters.map((m) => ({
        value: m.id,
        label: m.display_number
            ? `${m.display_number} - ${m.description || m.client?.name}`
            : m.description || `Matter ${m.id}`,
        main: m.display_number || m.description || `Matter ${m.id}`,
        description: m.description || m.client?.name || "",
    }));

    const renderMatterOption = (opt) => (
        <div className="flex flex-col">
            <span className="text-sm font-medium">{opt.main}</span>
            {opt.description && (
                <span className="text-xs text-slate-400 mt-0.5 truncate max-w-full block">{opt.description}</span>
            )}
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl mx-auto space-y-8 bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Time Tracker</h2>
                    <p className="mt-2 text-sm text-slate-500">Record your billable hours accurately.</p>
                </div>

                <div className="space-y-6">
                    {/* User Dropdown */}
                    <div className="space-y-2 relative z-20">
                        <label className="block text-sm font-semibold text-slate-700">Firm User</label>
                        <CustomSelect
                            options={userOptions}
                            value={selectedUser}
                            onChange={setSelectedUser}
                            placeholder="Select a user..."
                            disabled={isClockedIn || !!clockOutTime}
                        />
                    </div>

                    {/* Matter Dropdown */}
                    <div className="space-y-2 relative z-10">
                        <label className="block text-sm font-semibold text-slate-700">Matter</label>
                        <CustomSelect
                            options={matterOptions}
                            value={selectedMatter}
                            onChange={setSelectedMatter}
                            placeholder="Select a matter..."
                            disabled={isClockedIn || !!clockOutTime}
                            renderOption={renderMatterOption}
                            renderSelected={renderMatterOption}
                        />
                    </div>

                    {/* Time Display */}
                    <div className="bg-slate-900 rounded-xl p-8 my-8 shadow-inner shadow-black/20 text-center relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="relative z-10 flex flex-col items-center">
                            <span className="text-5xl sm:text-6xl font-mono font-bold text-white tabular-nums tracking-tight">
                                {formatTime(elapsedMs)}
                            </span>
                            <span className="text-slate-400 mt-2 text-sm font-medium tracking-widest uppercase">
                                {calculateHours(elapsedMs).toFixed(1)} Hours
                            </span>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="grid grid-cols-2 gap-4">
                        <Button
                            onClick={handleClockIn}
                            disabled={isClockedIn || !!clockOutTime || !selectedUser || !selectedMatter}
                            className="h-14 text-lg font-bold bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/20 disabled:opacity-50"
                        >
                            Clock In
                        </Button>
                        <Button
                            onClick={handleClockOut}
                            disabled={!isClockedIn}
                            className="h-14 text-lg font-bold bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/20 disabled:opacity-50"
                        >
                            Clock Out
                        </Button>
                    </div>

                    {/* Note */}
                    <div className="space-y-2 pt-4 border-t border-slate-100">
                        <label className="block text-sm font-semibold text-slate-700">Note (Optional)</label>
                        <Textarea
                            placeholder="Describe the activity..."
                            className="resize-none h-24"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            disabled={isSubmitting}
                        />
                    </div>

                    {/* Messages */}
                    {submitError && (
                        <div className="p-3 rounded-md bg-red-50 text-red-700 text-sm font-medium">{submitError}</div>
                    )}
                    {submitSuccess && (
                        <div className="p-3 rounded-md bg-green-50 text-green-700 text-sm font-medium">
                            Time activity submitted successfully!
                        </div>
                    )}

                    {/* Submit */}
                    <Button
                        onClick={handleSubmit}
                        disabled={!canSubmit || isSubmitting}
                        className="w-full h-14 text-lg font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-600/20 disabled:opacity-50 mt-6"
                    >
                        {isSubmitting ? "Submitting..." : "Submit Time Activity"}
                    </Button>

                    {clockOutTime && !isClockedIn && !submitSuccess && (
                        <div className="text-center mt-4">
                            <button
                                onClick={() => {
                                    setClockInTime(null);
                                    setClockOutTime(null);
                                    setElapsedMs(window.START_TIME_MIN * 60 * 1000);
                                }}
                                className="text-sm text-slate-500 hover:text-slate-700 underline underline-offset-4"
                            >
                                Reset Timer
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
