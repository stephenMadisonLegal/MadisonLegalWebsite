import React from "react";
import { FounderCard } from "@/components/ui/founder-card";
import milanImg from "@/assets/Milan.jpg";
import stephenImg from "@/assets/Stephen.jpg";
import { SEO } from "@/components/ui/seo";

const FOUNDERS = [
    {
        name: "Milan",
        title: "COO",
        bio: "Milan is a Patent Engineer at Torrey Pines Law Group®, where he focuses on artificial intelligence–driven patent preparation and prosecution, especially for large language models, machine learning, and other AI systems. He uses advanced prompt engineering and hands-on AI model experience to draft, analyze, and optimize technically precise, legally sound patent applications at the intersection of innovation and intellectual property. As an undergraduate at UC Irvine, Milan studies political science with a focus on IP and technology law, building the technical and legal foundation to become a patent attorney specializing in AI and emerging technologies. Beyond the firm and campus, he has served as Lead Youth Attorney in a community youth court and as a Live Well San Diego Youth Leader, experiences that strengthen his legal reasoning and policy perspective on how AI and law shape real people’s lives.",
        imageUrl: milanImg,
        linkedin: "https://www.linkedin.com/in/milan-shah1/",
        email: "MilanShah18@Gmail.com",
    },
    {
        name: "Stephen Giang",
        title: "CTO",
        bio: "Stephen is a Software Engineer at American Specialty Health and the Owner of Crossroads Tutoring, where he bridges the gap between scalable software architecture and personalized education. He leverages artificial intelligence to engineer automated test suites at ASH and to generate highly customized, technically precise study materials for his mathematics students. His rigorous foundation in computational science stems from a Bachelor of Science in Applied Mathematics with a Computer Science minor from San Diego State University. Beyond his primary roles, Stephen has collaborated with various small businesses to design and integrate custom automated systems that significantly improve their operational efficiency. This diverse, hands-on experience strengthens his technical perspective on how systems engineering and AI effectively solve real-world problems for organizations of any scale.",
        imageUrl: stephenImg,
        linkedin: "https://www.linkedin.com/in/stepheng753/",
        email: "StephenG753@Gmail.com",
    },
];

export default function MeetTheFounders() {
    return (
        <div className="w-full flex-1 pt-12">
            <SEO
                title="Meet the Founders | Milan & Stephen | MadisonLegal"
                description="Meet the multidisciplinary team behind MadisonLegal, blending high-level engineering logic with modern legal procedures."
            />
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold rounded-full border border-blue-200 bg-white text-blue-700 shadow-sm">
                        Core Team
                    </span>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
                        Meet the Founders
                    </h1>
                    <p className="mt-6 text-xl text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
                        The multi-disciplinary minds blending high-level engineering logic with modern legal procedures.
                    </p>
                </div>

                <div className="flex flex-col gap-12 mb-24">
                    <FounderCard {...FOUNDERS[0]} />
                    <FounderCard {...FOUNDERS[1]} reverse />
                </div>
            </div>
        </div>
    );
}
