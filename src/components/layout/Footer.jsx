import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Scale } from "lucide-react";
import { LegalModal } from "@/components/ui/legal-modal";
import termsText from "@/content/T&S.md?raw";
import privacyText from "@/content/privacy.md?raw";

export function Footer() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', text: '' });

  const openModal = (title, text) => {
    setModalContent({ title, text });
    setModalOpen(true);
  };

  const footerLinks = [
    { name: "Home", path: "/" },
    { name: "How Automation Works", path: "/how-automation-works" },
    { name: "Security", path: "/security" },
    { name: "Meet the Founders", path: "/meet-the-founders" },
    { name: "Try Products", path: "/demo" },
    { name: "Book a Demo", path: "/book-a-demo" },
  ];

  return (
    <>
      <footer className="bg-slate-100 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-16 mt-auto rounded-t-[3rem] mx-2 md:mx-6">
        <div className="container mx-auto px-6 text-center">
          <div className="flex flex-col items-center justify-center space-y-4 mb-10">
            <Link to="/" className="flex items-center space-x-2 group">
              <Scale className="text-blue-600 h-10 w-10 transition-transform group-hover:scale-110" />
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                MadisonLegal
              </span>
            </Link>
            <p className="max-w-md mx-auto text-slate-500 dark:text-slate-400 font-medium">
              Empowering top law firms with next-generation AI automation.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm font-semibold mb-8">
            {footerLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors uppercase tracking-wider"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="h-px w-24 bg-slate-300 dark:bg-slate-700 mx-auto my-8"></div>

          {/* Legal Links */}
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

      <LegalModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalContent.title}
        textContent={modalContent.text}
      />
    </>
  );
}
