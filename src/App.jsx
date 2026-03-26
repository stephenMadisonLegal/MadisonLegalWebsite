import { useState } from 'react'
import { motion } from 'framer-motion'
import ScrollExpandMedia from './components/ui/scroll-expansion-hero'
import RadialOrbitalTimeline from './components/ui/radial-orbital-timeline'
import { FounderCard } from './components/ui/founder-card'
import { ContactCard } from './components/ui/contact-card'
import { LegalModal } from './components/ui/legal-modal'
import { Input } from './components/ui/input'
import { Textarea } from './components/ui/textarea'
import { Button } from './components/ui/button'
import { Mail, MapPin, Phone, Scale, RefreshCw, Zap } from 'lucide-react'

// Import markdown contents as raw strings
import termsText from './content/T&S.md?raw'
import privacyText from './content/privacy.md?raw'
import milanImg from './assets/Milan.png'
import stephenImg from './assets/Stephen.jpg'

const TIMELINE_DATA = [
  {
    id: 1,
    title: "Discovery & Analysis",
    content: "We deeply analyze your firm's current workflows, identifying bottlenecks and opportunities for AI-driven automation.",
    date: "Phase 1",
    status: "completed",
    energy: 100,
    icon: MapPin,
    relatedIds: [2],
  },
  {
    id: 2,
    title: "Integration & Build",
    content: "Custom n8n workflows are built and seamlessly integrated into your existing practice management tools and databases.",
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
    energy: 50,
    icon: Scale,
    relatedIds: [4],
  },
  {
    id: 4,
    title: "Continuous Innovation",
    content: "With newfound time, we help you innovate your practice, exploring advanced AI capabilities beyond basic task automation.",
    date: "Phase 4",
    status: "pending",
    energy: 25,
    icon: Zap,
    relatedIds: [1],
  },
];

const FOUNDERS = [
  {
    name: "Milan",
    title: "COO",
    bio: "Milan is a Patent Engineer at Torrey Pines Law Group®, where he focuses on artificial intelligence–driven patent preparation and prosecution, especially for large language models, machine learning, and other AI systems. He uses advanced prompt engineering and hands-on AI model experience to draft, analyze, and optimize technically precise, legally sound patent applications at the intersection of innovation and intellectual property. As an undergraduate at UC Irvine, Milan studies political science with a focus on IP and technology law, building the technical and legal foundation to become a patent attorney specializing in AI and emerging technologies. Beyond the firm and campus, he has served as Lead Youth Attorney in a community youth court and as a Live Well San Diego Youth Leader, experiences that strengthen his legal reasoning and policy perspective on how AI and law shape real people’s lives.",
    imageUrl: milanImg,
    linkedin: "https://www.linkedin.com/in/milan-shah1/",
    email: "MilanShah18@Gmail.com"
  },
  {
    name: "Stephen Giang",
    title: "CTO",
    bio: "Stephen is a Software Engineer at American Specialty Health and the Owner of Crossroads Tutoring, where he bridges the gap between scalable software architecture and personalized education. He leverages artificial intelligence to engineer automated test suites at ASH and to generate highly customized, technically precise study materials for his mathematics students. His rigorous foundation in computational science stems from a Bachelor of Science in Applied Mathematics with a Computer Science minor from San Diego State University. Beyond his primary roles, Stephen has collaborated with various small businesses to design and integrate custom automated systems that significantly improve their operational efficiency. This diverse, hands-on experience strengthens his technical perspective on how systems engineering and AI effectively solve real-world problems for organizations of any scale.",
    imageUrl: stephenImg,
    linkedin: "https://www.linkedin.com/in/stepheng753/",
    email: "StephenG753@Gmail.com"
  }
];

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', text: '' });

  const openModal = (title, text) => {
    setModalContent({ title, text });
    setModalOpen(true);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    alert("Webhook integration coming soon!");
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 scroll-smooth">
      <ScrollExpandMedia
        mediaType="image"
        bgImageSrc="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=2000"
        mediaSrc="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200"
        scrollToExpand="Scroll to explore our methodology"
      >
        <div className="py-24" id="methodology">
          <RadialOrbitalTimeline timelineData={TIMELINE_DATA} />
        </div>

        <div className="py-24 bg-slate-100 relative overflow-hidden rounded-[3rem] my-12 mx-2 md:mx-6" id="about">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent"></div>

          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Meet the Founders</h2>
            <p className="mt-4 text-xl text-slate-600 font-medium">The minds behind MadisonLegal's automation excellence</p>
          </div>

          <div className="container mx-auto px-4">
            <FounderCard {...FOUNDERS[0]} />
            <FounderCard {...FOUNDERS[1]} reverse />
          </div>
        </div>

        <div className="py-24 bg-slate-50" id="contact">
          <div className="container mx-auto px-4 max-w-6xl">
            <ContactCard
              title="Transform Your Firm Today"
              description="Ready to reclaim thousands of hours and eliminate administrative bottleneck? Reach out to discover how our tailored AI workflows can revolutionize your practice."
              contactInfo={[
                { icon: Mail, label: 'Email', value: 'Info@MadisonLegal.ai' },
                { icon: Phone, label: 'Phone', value: '858-705-3905' },
                { icon: MapPin, label: 'Location', value: 'Global / Remote' }
              ]}
            >
              <form onSubmit={handleContactSubmit} className="flex w-full flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-bold text-slate-700 uppercase tracking-widest">Name</label>
                  <Input id="name" placeholder="John Doe" required className="h-12 border-slate-200 bg-white shadow-sm" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-bold text-slate-700 uppercase tracking-widest">Email Address</label>
                  <Input id="email" type="email" placeholder="john@lawfirm.com" required className="h-12 border-slate-200 bg-white shadow-sm" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-sm font-bold text-slate-700 uppercase tracking-widest">How can we help?</label>
                  <Textarea id="message" placeholder="Tell us about the workflows you want to automate..." required className="min-h-[150px] border-slate-200 bg-white resize-none shadow-sm" />
                </div>
                <Button type="submit" size="lg" className="h-14 mt-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold shadow-xl hover:shadow-2xl transition-all">
                  Send Inquiry
                </Button>
              </form>
            </ContactCard>
          </div>
        </div>

        <footer className="bg-slate-100 text-slate-600 py-12 border-t border-slate-200 rounded-t-[3rem] mx-2 md:mx-6 mt-12">
          <div className="container mx-auto px-4 text-center">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Scale className="text-blue-600 h-8 w-8" />
              <span className="text-2xl font-extrabold text-slate-900 tracking-tight">MadisonLegal</span>
            </div>
            <p className="mb-8 max-w-md mx-auto text-slate-500 font-medium">Empowering legal professionals with next-generation AI automation.</p>
            <div className="flex justify-center flex-wrap gap-8 text-sm font-bold">
              <button
                onClick={() => openModal("Terms & Conditions", termsText)}
                className="text-slate-500 hover:text-blue-600 transition-colors uppercase tracking-wider"
              >
                Terms & Conditions
              </button>
              <button
                onClick={() => openModal("Privacy Policy", privacyText)}
                className="text-slate-500 hover:text-blue-600 transition-colors uppercase tracking-wider"
              >
                Privacy Policy
              </button>
            </div>
            <p className="mt-12 text-sm text-slate-400 font-medium">
              © {new Date().getFullYear()} MadisonLegal. All rights reserved.
            </p>
          </div>
        </footer>
      </ScrollExpandMedia>

      <LegalModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalContent.title}
        textContent={modalContent.text}
      />
    </div>
  )
}

export default App
