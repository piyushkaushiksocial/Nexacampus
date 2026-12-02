"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Sparkles, ShieldCheck, ArrowRight } from "lucide-react";
import { submitLead, validateIndianPhone } from "@/lib/leads";
import { sound } from "@/lib/sound";

const STREAM_OPTIONS = [
  "MBA / Management",
  "B.Tech / Engineering",
  "MCA / Computer & AI",
  "BBA / Business",
  "BCA / Software & IT",
  "Commerce / B.Com",
  "Law",
  "Design & Architecture",
  "Science / Agriculture",
  "Not Sure Yet (Need Free Counseling)",
];

export function TimedContactPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [course, setCourse] = useState(STREAM_OPTIONS[0]);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("nex_timed_popup_shown")) {
        return;
      }
    } catch {
      // ignore storage errors
    }

    const timer = setTimeout(() => {
      setIsOpen(true);
      try {
        sessionStorage.setItem("nex_timed_popup_shown", "true");
      } catch {
        // ignore storage errors
      }
    }, 6000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    sound.tick();
    setIsOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }

    const { isValid, cleanPhone, error } = validateIndianPhone(phone);
    if (!isValid) {
      setErrorMsg(error || "Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    if (!city.trim()) {
      setErrorMsg("Please enter your city.");
      return;
    }

    setIsSubmitting(true);
    sound.snap();

    const res = await submitLead({
      fullName: name.trim(),
      phone: cleanPhone,
      email: email.trim(),
      targetCourse: course,
      source: `6-Second Timed Contact Popup (${city.trim()})`,
    });

    setIsSubmitting(false);
    setSubmittedId(res.leadId || "NEX-CONFIRMED");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#14171A]/55 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="relative w-full max-w-md bg-[#FCF9EA] border-2 border-[#14171A]/15 rounded-3xl shadow-2xl overflow-hidden"
          >
            {/* Top Accent Bar */}
            <div className="h-2 w-full bg-gradient-to-r from-[#BADFDB] via-[#FFA4A4] to-[#14171A]" />

            {/* Close Button */}
            <button
              onClick={handleClose}
              aria-label="Close contact form"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#FFA4A4] hover:bg-[#14171A] text-[#14171A] hover:text-[#FCF9EA] flex items-center justify-center transition-colors shadow-sm"
            >
              <X className="w-4 h-4 font-bold" />
            </button>

            <div className="p-6 sm:p-7">
              {submittedId ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#BADFDB] flex items-center justify-center mx-auto border border-[#14171A]/10">
                    <CheckCircle2 className="w-8 h-8 text-[#14171A]" />
                  </div>
                  <h3 className="text-2xl font-black text-[#14171A]">Thank You!</h3>
                  <p className="text-sm text-[#555E68] font-medium leading-relaxed">
                    Our counselors have received your details and will guide you with the best course options soon.
                  </p>
                  <div className="bg-white border border-[#14171A]/10 rounded-xl px-4 py-2.5 text-xs font-mono font-bold text-[#14171A] inline-block">
                    Reference ID: {submittedId}
                  </div>
                  <div className="pt-2">
                    <button
                      onClick={handleClose}
                      className="w-full py-3 rounded-xl bg-[#14171A] text-[#FCF9EA] font-bold text-sm hover:bg-[#FFA4A4] hover:text-[#14171A] transition-colors"
                    >
                      Back to Website
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="mb-5 pr-8">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#BADFDB] text-[#14171A] text-[11px] font-bold mb-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      Free Student Help
                    </span>
                    <h2 className="text-2xl font-black text-[#14171A] tracking-tight">
                      Contact Form
                    </h2>
                    <p className="text-xs text-[#555E68] font-medium mt-1">
                      Tell us what you want to study. Our counselors will help you for free.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-bold text-[#14171A] mb-1">
                        Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#14171A]/15 text-sm text-[#14171A] font-medium focus:outline-none focus:ring-2 focus:ring-[#FFA4A4]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#14171A] mb-1">
                        Contact Number <span className="text-red-500">*</span>
                      </label>
                      <div className="flex items-center rounded-xl bg-white border border-[#14171A]/15 focus-within:ring-2 focus-within:ring-[#FFA4A4] overflow-hidden">
                        <span className="px-3 py-2.5 text-xs font-mono font-bold text-[#555E68] bg-[#F6F2DE] border-r border-[#14171A]/10">
                          +91
                        </span>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errorMsg) setErrorMsg("");
                          }}
                          placeholder="10-digit mobile number"
                          className="w-full px-3 py-2.5 text-sm text-[#14171A] font-medium focus:outline-none bg-transparent"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#14171A] mb-1">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#14171A]/15 text-sm text-[#14171A] font-medium focus:outline-none focus:ring-2 focus:ring-[#FFA4A4]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#14171A] mb-1">
                        City <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g. Delhi, Mumbai, Bangalore, Jaipur"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#14171A]/15 text-sm text-[#14171A] font-medium focus:outline-none focus:ring-2 focus:ring-[#FFA4A4]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#14171A] mb-1">
                        Select Course / Stream <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#14171A]/15 text-sm text-[#14171A] font-semibold focus:outline-none focus:ring-2 focus:ring-[#FFA4A4] cursor-pointer"
                      >
                        {STREAM_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {errorMsg && (
                      <p className="text-xs font-bold text-red-600">{errorMsg}</p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 rounded-xl bg-[#14171A] hover:bg-[#FFA4A4] text-[#FCF9EA] hover:text-[#14171A] font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-sm disabled:opacity-60"
                    >
                      {isSubmitting ? "Sending..." : "Get Free Guidance"}
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#555E68] font-medium pt-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                      <span>100% Free & Safe. No spam calls.</span>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
