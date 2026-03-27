import React from "react";
import { ArticleCard } from "@/components/ui/card-23";
import { ShieldCheck } from "lucide-react";
import { SEO } from "@/components/ui/seo";

const SECURITY_DATA = [
  {
    tag: "Access",
    title: "Enterprise AI API Keys",
    description: "Your firm utilizes dedicated enterprise-grade API keys, ensuring no underlying data is trained on by LLM providers like OpenAI or Anthropic.",
    imageUrl: "https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&q=80&w=800",
    imageAlt: "Server lock",
  },
  {
    tag: "Infrastructure",
    title: "Secure VPS",
    description: "We deploy onto a secure Virtual Private Server (VPS), isolating your data environments and adding an extra layer against external attacks.",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800",
    imageAlt: "Servers in a datacenter",
  },
  {
    tag: "Privacy",
    title: "Data Encryption",
    description: "Every piece of sensitive client data is fully encrypted at rest and in transit. Rest easy knowing that only authorized personnel have access.",
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
    imageAlt: "Binary data stream",
  },
  {
    tag: "Legal",
    title: "Compliance",
    description: "Our solutions strictly align with localized confidentiality rules. We preserve attorney-client privilege while extracting AI insights.",
    imageUrl: "https://images.unsplash.com/photo-1758520145132-b0ecdb967295?auto=format&fit=crop&q=80&w=800",
    imageAlt: "Legal compliance check",
  }
];

export default function Security() {
  return (
    <div className="w-full flex-1 pt-12 pb-24 bg-slate-50 relative overflow-hidden">
      <SEO 
        title="Enterprise Security & Compliance | MadisonLegal" 
        description="Bank-level security, isolated VPS, and encrypted environments ensuring attorney-client privilege while utilizing AI insights." 
      />
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-100/40 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>

      <div className="container mx-auto px-6 text-center max-w-4xl mb-16">
        <div className="flex items-center justify-center space-x-2 mb-6 text-blue-700">
          <ShieldCheck className="h-8 w-8" />
          <span className="text-sm font-semibold uppercase tracking-widest">
            Bank-Level Security
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">Your Data, Assured.</h1>
        <p className="mt-6 text-xl text-slate-600 font-medium leading-relaxed">
          As a specialized legal automation partner, we understand ethical obligations. We implement multi-layered protections so you can trust AI with your most sensitive casework.
        </p>
      </div>

      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 justify-items-center">
          {SECURITY_DATA.map((card, idx) => (
            <ArticleCard key={idx} {...card} />
          ))}
        </div>
      </div>
    </div>
  );
}
