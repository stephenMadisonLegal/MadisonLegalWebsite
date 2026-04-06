import React, { useState } from "react";
import { ContactCard } from "@/components/ui/contact-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone } from "lucide-react";
import { SEO } from "@/components/ui/seo";
import { API_ENDPOINTS } from "@/config/api";

export default function BookADemo() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState(null);

    const handleContactSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);
        setIsSubmitted(false);

        const formData = {
            "first-name": e.target["first-name"].value,
            "last-name": e.target["last-name"].value,
            email: e.target.email.value,
            phone: e.target.phone.value,
            company: e.target.company.value,
            "company-size": e.target["company-size"].value,
        };

        try {
            console.log(API_ENDPOINTS.CONTACT);
            const response = await fetch(API_ENDPOINTS.CONTACT, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setIsSubmitted(true);
                e.target.reset();
            } else {
                setError("Failed to submit request. Please try again.");
            }
        } catch (err) {
            setError("An error occurred. Please try again later.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="w-full flex-1 py-12 bg-slate-50">
            <SEO
                title="Book a Demo | Transform Your Law Firm | MadisonLegal"
                description="Schedule a risk-free consultation with MadisonLegal. Discover how tailored AI workflows can save your firm thousands of hours."
            />
            <div className="container mx-auto px-4 max-w-6xl">
                <ContactCard
                    title="Transform Your Firm Today"
                    description="Ready to reclaim thousands of hours and eliminate administrative bottleneck? Reach out to discover how our tailored AI workflows can revolutionize your practice."
                    contactInfo={[
                        { icon: Mail, label: "Email", value: "Info@MadisonLegal.ai" },
                        { icon: Phone, label: "Phone", value: "858-705-3905" },
                        { icon: MapPin, label: "Location", value: "Global / Remote" },
                    ]}
                >
                    <form onSubmit={handleContactSubmit} className="flex w-full flex-col gap-6">
                        <div className="flex flex-col md:flex-row gap-6">
                            <div className="flex flex-col gap-2 flex-1">
                                <label
                                    htmlFor="first-name"
                                    className="text-sm font-bold text-slate-700 uppercase tracking-widest"
                                >
                                    First Name
                                </label>
                                <Input
                                    id="first-name"
                                    placeholder="John"
                                    required
                                    className="h-12 border-slate-200 bg-white shadow-sm"
                                />
                            </div>
                            <div className="flex flex-col gap-2 flex-1">
                                <label
                                    htmlFor="last-name"
                                    className="text-sm font-bold text-slate-700 uppercase tracking-widest"
                                >
                                    Last Name
                                </label>
                                <Input
                                    id="last-name"
                                    placeholder="Doe"
                                    required
                                    className="h-12 border-slate-200 bg-white shadow-sm"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col md:flex-row gap-6">
                            <div className="flex flex-col gap-2 flex-1">
                                <label
                                    htmlFor="email"
                                    className="text-sm font-bold text-slate-700 uppercase tracking-widest"
                                >
                                    Email Address
                                </label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="john@lawfirm.com"
                                    required
                                    className="h-12 border-slate-200 bg-white shadow-sm"
                                />
                            </div>
                            <div className="flex flex-col gap-2 flex-1">
                                <label
                                    htmlFor="phone"
                                    className="text-sm font-bold text-slate-700 uppercase tracking-widest"
                                >
                                    Phone Number
                                </label>
                                <Input
                                    id="phone"
                                    type="tel"
                                    placeholder="123-456-7890"
                                    required
                                    className="h-12 border-slate-200 bg-white shadow-sm"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col md:flex-row gap-6">
                            <div className="flex flex-col gap-2 flex-1">
                                <label
                                    htmlFor="company"
                                    className="text-sm font-bold text-slate-700 uppercase tracking-widest"
                                >
                                    Company
                                </label>
                                <Input
                                    id="company"
                                    placeholder="Doe & Partners LLC"
                                    required
                                    className="h-12 border-slate-200 bg-white shadow-sm"
                                />
                            </div>
                            <div className="flex flex-col gap-2 flex-1">
                                <label
                                    htmlFor="company-size"
                                    className="text-sm font-bold text-slate-700 uppercase tracking-widest whitespace-nowrap"
                                >
                                    Company Size
                                </label>
                                <select
                                    id="company-size"
                                    defaultValue=""
                                    required
                                    className="h-12 border border-slate-200 bg-white shadow-sm rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
                                >
                                    <option value="" disabled>
                                        Select...
                                    </option>
                                    <option value="1-10">1-10</option>
                                    <option value="11-50">11-50</option>
                                    <option value="51-200">51-200</option>
                                    <option value="200+">200+</option>
                                </select>
                            </div>
                        </div>

                        {isSubmitted && (
                            <div className="p-4 text-sm font-semibold text-green-800 rounded-lg bg-green-50 border border-green-200 shadow-sm animate-fade-in text-center mt-2">
                                Thank you! Your demo request has been received. We will be in touch shortly.
                            </div>
                        )}

                        {error && (
                            <div className="p-4 text-sm font-semibold text-red-800 rounded-lg bg-red-50 border border-red-200 shadow-sm text-center mt-2">
                                {error}
                            </div>
                        )}

                        <Button
                            disabled={isSubmitting}
                            type="submit"
                            size="lg"
                            className="h-14 mt-4 bg-gradient-to-br from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-none text-white text-lg font-bold shadow-xl shadow-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/50 transition-all"
                        >
                            {isSubmitting ? "Submitting..." : "Book a Demo"}
                        </Button>
                    </form>
                </ContactCard>
            </div>
        </div>
    );
}
