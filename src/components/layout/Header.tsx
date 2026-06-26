import React, { useState, useEffect } from "react";
import { Container } from "../common/Container";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { Menu, X, ArrowRight, Layers } from "lucide-react";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 1023px)");

  // Handle scroll detection for dynamic visual styles
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen && isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen, isMobile]);

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Integrations", href: "#integrations" },
    { label: "Analytics", href: "#analytics" },
    { label: "Pricing", href: "#pricing" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" }
  ];

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0d1a21]/90 backdrop-blur-md border-b border-[#244655]/80 shadow-lg shadow-black/40 py-3"
          : "bg-transparent border-b border-transparent py-5"
      }`}
    >
      <Container>
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2.5 text-xl font-bold text-[#F1F6F4] tracking-tight group hover:opacity-95 transition-opacity font-[JetBrains_Mono]"
            aria-label="FlowSync AI Home"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-[#FFC801] to-[#FF9932] shadow-md shadow-[#FFC801]/20 group-hover:scale-105 transition-transform duration-200">
              <Layers className="h-5.5 w-5.5 text-[#172B36]" />
            </div>
            <span className="bg-gradient-to-r from-[#F1F6F4] to-[#D9E8E2] bg-clip-text text-transparent">
              FlowSync <span className="text-[#FFC801] font-extrabold">AI</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#89a5ad] hover:text-[#F1F6F4] transition-colors duration-150 relative py-1.5 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-[#FFC801] after:transition-all after:duration-200 font-[JetBrains_Mono]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTAs Desktop */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('open-lead-modal', { detail: { intent: 'Login' } }))}
              className="text-sm font-semibold text-[#D9E8E2] hover:text-white px-4 py-2 transition-colors font-[JetBrains_Mono] cursor-pointer"
            >
              Log In
            </button>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('open-lead-modal', { detail: { intent: 'Waitlist' } }))}
              className="glow-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FFC801] to-[#FF9932] px-5 py-2.5 text-sm font-extrabold text-[#172B36] shadow-lg shadow-[#FFC801]/15 hover:shadow-[#FFC801]/25 hover:opacity-95 transition-all font-[JetBrains_Mono] cursor-pointer"
            >
              Start Automating
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-[#244655] bg-[#172B36]/50 text-[#D9E8E2] hover:text-white focus:outline-none"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile Menu Backdrop */}
      <div
        className={`lg:hidden fixed inset-0 top-[65px] bg-black/70 backdrop-blur-sm transition-opacity duration-300 z-40 ${
          isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Mobile Menu Container */}
      <div
        id="mobile-menu"
        className={`lg:hidden fixed left-0 right-0 top-[65px] bg-[#0d1a21]/95 border-b border-[#244655] backdrop-blur-lg transition-all duration-300 ease-in-out origin-top z-40 ${
          isMenuOpen ? "opacity-100 scale-y-100 translate-y-0" : "opacity-0 scale-y-95 -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="px-6 py-8 space-y-6 max-h-[calc(100vh-80px)] overflow-y-auto">
          <nav className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="text-base font-bold text-[#D9E8E2] hover:text-[#FFC801] transition-colors py-1 border-b border-[#244655] font-[JetBrains_Mono]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          
          <div className="pt-4 flex flex-col gap-4">
            <button
              onClick={() => {
                handleLinkClick();
                window.dispatchEvent(new CustomEvent('open-lead-modal', { detail: { intent: 'Login' } }));
              }}
              className="w-full text-center py-3 rounded-xl border border-[#244655] font-bold text-[#D9E8E2] hover:text-white transition-colors font-[JetBrains_Mono] cursor-pointer"
            >
              Log In
            </button>
            <button
              onClick={() => {
                handleLinkClick();
                window.dispatchEvent(new CustomEvent('open-lead-modal', { detail: { intent: 'Waitlist' } }));
              }}
              className="w-full text-center py-3 rounded-xl bg-gradient-to-r from-[#FFC801] to-[#FF9932] font-extrabold text-[#172B36] shadow-md shadow-[#FFC801]/20 hover:shadow-[#FFC801]/30 hover:opacity-95 transition-all flex items-center justify-center gap-2 font-[JetBrains_Mono] cursor-pointer"
            >
              Start Automating
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
