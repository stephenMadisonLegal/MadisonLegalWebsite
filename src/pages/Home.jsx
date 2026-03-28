import React from "react";
import { Link } from "react-router-dom";
import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";
import { ArticleCard } from "@/components/ui/card-23";
import IntegrationHero from "@/components/ui/integration-hero";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/ui/seo";
import bgVideo from "@/assets/bgvideo.mp4";

const FEATURES_DATA = [
  {
    tag: "Efficiency",
    title: "Automate Repetitive Tasks",
    description: "Free your team from tedious data entry, document review, and administrative overhead. Reclaim hundreds of billable hours each month.",
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    imageAlt: "Server room",
  },
  {
    tag: "Precision",
    title: "Enhance Accuracy",
    description: "Eliminate human error in case preparation and legal research. Our AI workflows guarantee consistency and rigorous factual precision.",
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
    imageAlt: "Code running on screen",
  },
  {
    tag: "Growth",
    title: "Gain Competitive Advantage",
    description: "Stay ahead of the competition by accelerating turnarounds. Happy clients and optimized resources mean unprecedented firm growth.",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    imageAlt: "Data chart rising",
  }
];

export default function Home() {
  return (
    <div className="w-full">
      <SEO 
        title="MadisonLegal | AI Workflow Automation for Law Firms" 
        description="Revolutionize your law firm with automated AI workflows. Free your team from tedious data entry and reclaim billable hours today." 
      />
      <ScrollExpandMedia
        mediaType="video"
        bgImageSrc="https://images.unsplash.com/photo-1529854140025-25995121f16f?auto=format&fit=crop&q=80&w=2000"
        mediaSrc={bgVideo}
        posterSrc="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200"
        scrollToExpand="Scroll to explore our capabilities"
      >
        <div className="py-24 text-center" id="cta">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
            Ready to Revolutionize Your Firm?
          </h2>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto font-medium">
            Join leading law firms who have already automated their practice. We will architect and deploy your customized AI system completely risk-free—if it doesn't deliver measurable value to your firm, you pay nothing. Schedule a consultation today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="h-16 px-10 bg-gradient-to-br from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-none text-white text-xl font-bold shadow-xl shadow-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/50 transition-all rounded-xl w-full sm:w-auto">
              <Link to="/book-a-demo">Book a Demo</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-16 px-10 border-2 border-slate-200 hover:border-blue-600 hover:text-blue-600 hover:bg-blue-50 text-slate-900 text-xl font-bold transition-all rounded-xl w-full sm:w-auto">
              <Link to="/demo">Try Live Demo</Link>
            </Button>
          </div>
        </div>

        {/* Features Row */}
        <div className="py-24 bg-slate-50" id="features">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold rounded-full border border-blue-200 bg-white text-blue-700 shadow-sm">
                Why Automate?
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">The MadisonLegal Advantage</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center">
              {FEATURES_DATA.map((feature, idx) => (
                <ArticleCard key={idx} {...feature} />
              ))}
            </div>
          </div>
        </div>

        {/* Integration */}
        <IntegrationHero />

      </ScrollExpandMedia>
    </div>
  );
}
