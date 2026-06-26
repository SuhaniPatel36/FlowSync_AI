import React, { useState, useEffect } from "react";
import { X, ArrowRight, Sparkles, CheckCircle } from "lucide-react";
import { cn } from "../../utils/cn";

export const LeadModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [intent, setIntent] = useState("Waitlist");
  
  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  // Listen for custom event to open modal
  useEffect(() => {
    const handleOpenModal = (e: any) => {
      setIntent(e.detail?.intent || "Waitlist");
      setIsSuccess(false);
      setName("");
      setEmail("");
      setCompany("");
      setError("");
      setIsOpen(true);
    };

    window.addEventListener("open-lead-modal", handleOpenModal);
    return () => window.removeEventListener("open-lead-modal", handleOpenModal);
  }, []);

  // Close when clicking outside
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  setIsSubmitting(true);
  setError("");

  try {
    if (!name.trim() || !email.trim()) {
      throw new Error("Please enter your name and email.");
    }

    await new Promise((resolve) => setTimeout(resolve, 700));

    console.log("Lead submitted:", {
      name: name.trim(),
      email: email.trim(),
      company: company.trim(),
      intent,
    });

    setIsSuccess(true);
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Something went wrong."
    );
  } finally {
    setIsSubmitting(false);
  }
};

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#0d1a21]/80 backdrop-blur-sm transition-opacity"
        onClick={() => setIsOpen(false)}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md transform overflow-hidden rounded-2xl bg-[#172B36] border border-[#244655] shadow-2xl transition-all p-6 md:p-8 animate-fade-up">
        {/* Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute right-4 top-4 rounded-lg p-2 text-[#89a5ad] hover:bg-[#244655] hover:text-[#F1F6F4] transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {!isSuccess ? (
          <>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-5 w-5 text-[#FFC801]" />
              <span className="text-xs font-bold text-[#FFC801] uppercase tracking-wider font-[JetBrains_Mono]">
                {intent === "Demo" ? "Request a Demo" : "Start Automating"}
              </span>
            </div>
            <h3 className="text-2xl font-extrabold text-[#F1F6F4] font-[JetBrains_Mono] mb-2">
              {intent === "Demo" ? "Let's build your pipeline." : "Create your free account."}
            </h3>
            <p className="text-sm text-[#89a5ad] mb-6">
              Enter your details below and our team will get you set up with a secure isolated workspace immediately.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-xs font-bold text-[#D9E8E2] mb-1 font-[JetBrains_Mono]">Full Name</label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full rounded-xl bg-[#0d1a21] border border-[#244655] px-4 py-3 text-[#F1F6F4] placeholder:text-[#56757e] focus:outline-none focus:border-[#FFC801] focus:ring-1 focus:ring-[#FFC801] transition-all font-[JetBrains_Mono] text-sm"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-xs font-bold text-[#D9E8E2] mb-1 font-[JetBrains_Mono]">Work Email</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@company.com"
                  className="w-full rounded-xl bg-[#0d1a21] border border-[#244655] px-4 py-3 text-[#F1F6F4] placeholder:text-[#56757e] focus:outline-none focus:border-[#FFC801] focus:ring-1 focus:ring-[#FFC801] transition-all font-[JetBrains_Mono] text-sm"
                  required
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-xs font-bold text-[#D9E8E2] mb-1 font-[JetBrains_Mono]">Company Name</label>
                <input
                  id="company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Acme Corp"
                  className="w-full rounded-xl bg-[#0d1a21] border border-[#244655] px-4 py-3 text-[#F1F6F4] placeholder:text-[#56757e] focus:outline-none focus:border-[#FFC801] focus:ring-1 focus:ring-[#FFC801] transition-all font-[JetBrains_Mono] text-sm"
                />
              </div>

              {error && (
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-[JetBrains_Mono]">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className={cn(
                  "mt-4 w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FFC801] to-[#FF9932] px-5 py-3.5 text-sm font-extrabold text-[#172B36] shadow-lg hover:shadow-[#FFC801]/25 hover:opacity-95 transition-all font-[JetBrains_Mono]",
                  isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                )}
              >
                {isSubmitting ? "Processing..." : (
                  <>
                    {intent === "Demo" ? "Book Demo" : "Get Started"}
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center text-center py-8">
            <div className="h-16 w-16 rounded-full bg-[#D9E8E2]/10 border border-[#D9E8E2]/20 flex items-center justify-center mb-6">
              <CheckCircle className="h-8 w-8 text-[#D9E8E2]" />
            </div>
            <h3 className="text-2xl font-extrabold text-[#F1F6F4] font-[JetBrains_Mono] mb-2">
              Request Received
            </h3>
            <p className="text-sm text-[#89a5ad] mb-8 max-w-xs mx-auto">
              We've successfully added you to our system. A FlowSync representative will be in touch with your workspace details shortly.
            </p>
            <button
              onClick={() => setIsOpen(false)}
              className="w-full rounded-xl bg-[#244655] px-5 py-3.5 text-sm font-bold text-[#F1F6F4] hover:bg-[#2c515f] transition-all font-[JetBrains_Mono]"
            >
              Back to Website
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
