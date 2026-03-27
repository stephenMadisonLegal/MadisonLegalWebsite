import React from "react";
import RadialOrbitalTimeline from "@/components/ui/radial-orbital-timeline";
import BeforeAfterSplit from "@/components/ui/before-after-split";
import ScrollStoryPath from "@/components/ui/scroll-story-path";
import { MapPin, RefreshCw, Scale, Zap } from "lucide-react";
import { SEO } from "@/components/ui/seo";

const TIMELINE_DATA = [
  {
    id: 1,
    title: "Discovery & Analysis",
    content: "We collaborate on your firm's current workflows, identifying bottlenecks and opportunities for AI-driven automation.",
    date: "Phase 1",
    status: "completed",
    energy: 100,
    icon: MapPin,
    relatedIds: [2],
  },
  {
    id: 2,
    title: "Integration & Build",
    content: "Custom workflows are built and seamlessly integrated into your existing practice management tools and databases.",
    date: "Phase 2",
    status: "in-progress",
    energy: 85,
    icon: RefreshCw,
    relatedIds: [3],
  },
  {
    id: 3,
    title: "Measure & Optimize",
    content: "We deploy the automation and strictly monitor performance metrics, ensuring maximum time-saving efficiency.",
    date: "Phase 3",
    status: "pending",
    energy: 65,
    icon: Scale,
    relatedIds: [4],
  },
  {
    id: 4,
    title: "Continuous Innovation",
    content: "With newfound time, we help you innovate your practice, exploring advanced AI capabilities beyond basic task automation.",
    date: "Phase 4",
    status: "pending",
    energy: 75,
    icon: Zap,
    relatedIds: [1],
  },
];

export default function HowAutomationWorks() {
  return (
    <div className="w-full flex-1">
      <SEO 
        title="How AI Automation Works | MadisonLegal Methodology" 
        description="Learn how MadisonLegal analyzes, builds, and deploys custom AI workflows integrated seamlessly into your practice management tools." 
      />
      <div className="pt-12 pb-0" id="methodology">
        <RadialOrbitalTimeline timelineData={TIMELINE_DATA} />
      </div>
      <ScrollStoryPath />
      <BeforeAfterSplit />
    </div>
  );
}
