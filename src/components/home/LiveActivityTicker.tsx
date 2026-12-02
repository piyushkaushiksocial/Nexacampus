"use client";

import { motion } from "framer-motion";
import { Sparkles, CheckCircle2, TrendingUp, ShieldCheck, Flame, Award } from "lucide-react";

const TICKER_ITEMS = [
  { icon: Flame, text: "2026 ADMISSIONS OPEN", tag: "Apply Now", color: "bg-[#FFA4A4] text-[#14171A]" },
  { icon: ShieldCheck, text: "100% UGC APPROVED DEGREES", tag: "Verified", color: "bg-[#BADFDB] text-[#14171A]" },
  { icon: TrendingUp, text: "STRONG JOB PLACEMENT HELP", tag: "Top Companies", color: "bg-[#FCF9EA] text-[#14171A]" },
  { icon: Award, text: "0% INTEREST MONTHLY EMI", tag: "Easy Fees", color: "bg-[#FFA4A4] text-[#14171A]" },
  { icon: CheckCircle2, text: "CAMPUS & FLEXIBLE STUDY MODES", tag: "Your Choice", color: "bg-[#BADFDB] text-[#14171A]" },
  { icon: Sparkles, text: "FREE COUNSELING FROM MENTORS", tag: "IIM & IIT Alumni", color: "bg-[#FCF9EA] text-[#14171A]" },
];

export function LiveActivityTicker() {
  return (
    <div className="w-full bg-[#14171A] text-[#FCF9EA] py-3.5 overflow-hidden border-y border-[#14171A] relative z-20 shadow-md">
      <div className="flex items-center">
        {/* Infinite gliding marquee */}
        <motion.div
          className="flex items-center gap-8 whitespace-nowrap will-change-transform"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 28,
          }}
          whileHover={{ animationPlayState: "paused" }}
        >
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="inline-flex items-center gap-3 text-xs font-bold tracking-wide">
                <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider ${item.color}`}>
                  {item.tag}
                </span>
                <span className="flex items-center gap-1.5 text-white/90">
                  <Icon className="w-3.5 h-3.5 text-[#FFA4A4]" />
                  {item.text}
                </span>
                <span className="text-white/20 select-none">•</span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
