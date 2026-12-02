"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Users, Sparkles, CheckCircle2, ArrowRight, MessageCircle, Award } from "lucide-react";
import { CounselingDrawer } from "@/components/counseling/CounselingDrawer";
import { sound } from "@/lib/sound";

export function MentorNetworkSection() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <>
      <section className="py-16 px-6 max-w-7xl mx-auto border-b border-[#14171A]/[0.08]">
        <div className="relative rounded-3xl bg-white border-2 border-[#14171A]/10 p-6 sm:p-10 lg:p-12 shadow-[0_20px_50px_-15px_rgba(20,23,26,0.08)] overflow-hidden">
          {/* Subtle decorative blobs */}
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[#BADFDB]/40 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-[#FFA4A4]/30 blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#BADFDB] border border-[#14171A]/10 text-[#14171A] text-xs font-black uppercase tracking-wider">
                <Users className="w-3.5 h-3.5" />
                Mentor Network
              </div>

              <div className="space-y-2">
                <p className="text-sm font-bold text-[#555E68]">
                  Not sure where to start?
                </p>
                <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#14171A] leading-[1.1]">
                  Join a{" "}
                  <span className="relative inline-block">
                    <span className="relative z-10">Free Guidance Session</span>
                    <span className="absolute bottom-1 left-0 w-full h-3 bg-[#FFA4A4]/60 -z-0 rounded-sm" />
                  </span>
                </h2>
              </div>

              <p className="text-base sm:text-lg font-bold text-[#14171A] leading-snug">
                Learn from IIM and IIT alumni, current students, and friendly academic counselors.
              </p>

              <p className="text-sm sm:text-base text-[#555E68] font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Get honest advice from seniors who have already walked this path. Ask simple questions about subjects, fees, or jobs, and pick the right course with confidence.
              </p>

              {/* Simple Trust Pills */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FCF9EA] border border-[#14171A]/10 text-xs font-bold text-[#14171A]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  IIM &amp; IIT Mentors
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FCF9EA] border border-[#14171A]/10 text-xs font-bold text-[#14171A]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  100% Free for Students
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FCF9EA] border border-[#14171A]/10 text-xs font-bold text-[#14171A]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Clear &amp; Simple Advice
                </span>
              </div>

              <div className="pt-2 flex flex-wrap justify-center lg:justify-start gap-3">
                <button
                  onClick={() => {
                    sound.snap();
                    setIsDrawerOpen(true);
                  }}
                  className="px-7 py-4 bg-[#14171A] text-[#FCF9EA] hover:bg-[#FFA4A4] hover:text-[#14171A] font-bold text-sm rounded-2xl transition-all inline-flex items-center gap-2 shadow-md hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Sparkles className="w-4 h-4" />
                  Explore Now — It&apos;s Free
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Visual Card */}
            <div className="lg:col-span-5">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className="relative rounded-3xl bg-[#FCF9EA] border-2 border-[#14171A]/10 p-5 shadow-md"
              >
                <div className="relative h-64 sm:h-72 w-full rounded-2xl overflow-hidden border border-[#14171A]/10">
                  <Image
                    src="/images/hero-student.jpg"
                    alt="Student talking with mentor"
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14171A]/75 via-transparent to-transparent" />

                  <div className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-white/95 text-[#14171A] text-xs font-bold flex items-center gap-1.5 shadow-sm">
                    <Award className="w-3.5 h-3.5 text-[#FFA4A4]" />
                    Verified Mentor Network
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 border border-[#14171A]/10 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-black text-[#14171A]">
                        Live 1-on-1 Help
                      </p>
                      <p className="text-[11px] text-[#555E68] font-medium">
                        Talk to our counselors &amp; alumni mentors
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        sound.snap();
                        setIsDrawerOpen(true);
                      }}
                      className="shrink-0 px-3.5 py-2 rounded-xl bg-[#BADFDB] hover:bg-[#FFA4A4] text-[#14171A] text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Ask Now
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <CounselingDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </>
  );
}
