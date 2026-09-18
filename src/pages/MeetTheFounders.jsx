import React from "react";
import { FounderCard } from "@/components/ui/founder-card";
import stephenImg from "@/assets/Stephen.jpg";
import { SEO } from "@/components/ui/seo";

const FOUNDER = {
    name: "Stephen Giang",
    title: "Founder & CTO",
    bio: "Stephen is a Software Engineer at American Specialty Health and the Owner of Crossroads Tutoring, where he bridges the gap between scalable software architecture and personalized education. He leverages artificial intelligence to engineer automated test suites at ASH and to generate highly customized, technically precise study materials for his mathematics students. His rigorous foundation in computational science stems from a Bachelor of Science in Applied Mathematics with a Computer Science minor from San Diego State University. Beyond his primary roles, Stephen has collaborated with various small businesses to design and integrate custom automated systems that significantly improve their operational efficiency. This diverse, hands-on experience strengthens his technical perspective on how systems engineering and AI effectively solve real-world problems for organizations of any scale.",
    imageUrl: stephenImg,
    linkedin: "https://www.linkedin.com/in/stepheng753/",
    email: "StephenG753@Gmail.com",
};

export default function MeetTheFounders() {
    return (
        <div className="w-full flex-1 pt-12">
            <SEO
                title="Meet the Founder | Stephen | MadisonLegal"
                description="Meet the engineering mind behind MadisonLegal, blending high-level software logic with modern legal procedures."
            />
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold rounded-full border border-blue-200 bg-white text-blue-700 shadow-sm">
                        Leadership
                    </span>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
                        Meet the Founder
                    </h1>
                    <p className="mt-6 text-xl text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
                        Blending high-level engineering logic with modern legal workflows.
                    </p>
                </div>

                <div className="flex flex-col gap-12 mb-24 max-w-4xl mx-auto">
                    <FounderCard {...FOUNDER} />
                </div>
            </div>
        </div>
    );
}
