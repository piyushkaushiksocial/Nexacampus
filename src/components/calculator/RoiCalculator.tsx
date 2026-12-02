"use client";

import React, { useState, useMemo } from "react";
import { Calculator, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";

interface RoiCalculatorProps {
  initialFee?: number;
  initialProgramName?: string;
  onClose?: () => void;
}

export function RoiCalculator({
  initialFee = 180000,
  initialProgramName = "MBA / Management",
  onClose,
}: RoiCalculatorProps) {
  const [courseFee, setCourseFee] = useState<number>(initialFee);
  const [tenureMonths, setTenureMonths] = useState<number>(12);
  const [scholarshipPercent, setScholarshipPercent] = useState<number>(20);

  const effectiveFee = useMemo(() => {
    return Math.round(courseFee * (1 - scholarshipPercent / 100));
  }, [courseFee, scholarshipPercent]);

  const savedAmount = useMemo(() => {
    return Math.max(0, courseFee - effectiveFee);
  }, [courseFee, effectiveFee]);

  const monthlyEmi = useMemo(() => {
    return Math.round(effectiveFee / tenureMonths);
  }, [effectiveFee, tenureMonths]);

  const formatInr = (val: number) => {
    return "₹" + val.toLocaleString("en-IN");
  };

  return (
    <div className="bg-white border-2 border-[#14171A]/10 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-[0_16px_40px_-8px_rgba(20,23,26,0.08)]">
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#BADFDB]/25 blur-[90px] pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#14171A]/10 pb-5 mb-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#FFA4A4] flex items-center justify-center">
            <Calculator className="w-5 h-5 text-[#14171A]" />
          </div>
          <div>
            <h3 className="text-xl font-black text-[#14171A] tracking-tight flex items-center gap-2">
              Simple Monthly EMI Calculator
            </h3>
            <p className="text-xs text-[#555E68] font-medium">
              Selected: <span className="text-[#14171A] font-bold">{initialProgramName}</span> — see how much you pay each month.
            </p>
          </div>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="text-[#555E68] hover:text-[#14171A] text-xs px-3 py-1.5 rounded-lg border border-[#14171A]/10 hover:border-[#14171A]/30 transition-colors font-bold"
          >
            Close
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
        {/* Left: Simple Sliders */}
        <div className="lg:col-span-7 space-y-5">
          {/* Quick Presets */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-[#555E68] font-bold mr-1">Pick a course:</span>
            <button
              onClick={() => {
                setCourseFee(180000);
                setScholarshipPercent(20);
              }}
              className="text-xs px-3 py-1.5 rounded-xl bg-[#FCF9EA] hover:bg-[#BADFDB] text-[#14171A] border border-[#14171A]/10 font-bold transition-colors"
            >
              MBA
            </button>
            <button
              onClick={() => {
                setCourseFee(160000);
                setScholarshipPercent(25);
              }}
              className="text-xs px-3 py-1.5 rounded-xl bg-[#FCF9EA] hover:bg-[#BADFDB] text-[#14171A] border border-[#14171A]/10 font-bold transition-colors"
            >
              MCA
            </button>
            <button
              onClick={() => {
                setCourseFee(140000);
                setScholarshipPercent(20);
              }}
              className="text-xs px-3 py-1.5 rounded-xl bg-[#FCF9EA] hover:bg-[#BADFDB] text-[#14171A] border border-[#14171A]/10 font-bold transition-colors"
            >
              BBA
            </button>
            <button
              onClick={() => {
                setCourseFee(420000);
                setScholarshipPercent(30);
              }}
              className="text-xs px-3 py-1.5 rounded-xl bg-[#FCF9EA] hover:bg-[#BADFDB] text-[#14171A] border border-[#14171A]/10 font-bold transition-colors"
            >
              B.Tech
            </button>
          </div>

          {/* 1. Total Fee */}
          <div className="bg-[#FCF9EA] border border-[#14171A]/10 rounded-2xl p-4">
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs text-[#14171A] font-bold">1. Total Course Fee</label>
              <span className="text-base font-black text-[#14171A]">{formatInr(courseFee)}</span>
            </div>
            <input
              type="range"
              min={50000}
              max={500000}
              step={10000}
              value={courseFee}
              onChange={(e) => setCourseFee(Number(e.target.value))}
              className="w-full accent-[#14171A] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[#555E68] font-medium mt-1">
              <span>₹50,000</span>
              <span>₹2.5 Lakhs</span>
              <span>₹5 Lakhs</span>
            </div>
          </div>

          {/* 2. Scholarship Discount */}
          <div className="bg-[#BADFDB]/30 border border-[#BADFDB] rounded-2xl p-4">
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs text-[#14171A] font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#14171A]" />
                2. Scholarship / Fee Discount
              </label>
              <span className="text-base font-black text-[#14171A]">{scholarshipPercent}% Off</span>
            </div>
            <input
              type="range"
              min={0}
              max={50}
              step={5}
              value={scholarshipPercent}
              onChange={(e) => setScholarshipPercent(Number(e.target.value))}
              className="w-full accent-[#14171A] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[#555E68] font-medium mt-1">
              <span>0% (No Discount)</span>
              <span>25% Off</span>
              <span>50% Off</span>
            </div>
          </div>

          {/* 3. Months */}
          <div className="bg-[#FCF9EA] border border-[#14171A]/10 rounded-2xl p-4">
            <label className="text-xs text-[#14171A] font-bold block mb-2.5">
              3. Choose How Many Months to Pay (0% Interest)
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[6, 12, 18, 24].map((months) => (
                <button
                  key={months}
                  onClick={() => setTenureMonths(months)}
                  className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${
                    tenureMonths === months
                      ? "bg-[#14171A] text-[#FCF9EA] border-[#14171A]"
                      : "bg-white text-[#14171A] border-[#14171A]/10 hover:bg-[#BADFDB]/50"
                  }`}
                >
                  {months} Months
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Simple Answer Box */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-[#FCF9EA] border-2 border-[#14171A]/10 rounded-3xl p-6 space-y-5">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#BADFDB] text-[#14171A] text-[11px] font-bold mb-3">
              Your Monthly Payment
            </span>

            <div className="text-4xl sm:text-5xl font-black text-[#14171A] tracking-tight">
              {formatInr(monthlyEmi)}
              <span className="text-sm font-bold text-[#555E68]"> / month</span>
            </div>

            <p className="text-xs text-[#555E68] font-medium mt-2">
              For {tenureMonths} months at 0% extra interest.
            </p>
          </div>

          <div className="space-y-2.5 bg-white border border-[#14171A]/10 rounded-2xl p-4 text-xs">
            <div className="flex justify-between">
              <span className="text-[#555E68] font-medium">Actual Fee:</span>
              <span className="font-bold text-[#14171A]">{formatInr(courseFee)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#555E68] font-medium">You Save:</span>
              <span className="font-bold text-emerald-700">- {formatInr(savedAmount)}</span>
            </div>
            <div className="flex justify-between border-t border-[#14171A]/10 pt-2">
              <span className="text-[#14171A] font-bold">Final Fee to Pay:</span>
              <span className="font-black text-[#14171A]">{formatInr(effectiveFee)}</span>
            </div>
          </div>

          <div className="space-y-3">
            <Link
              href="/colleges"
              className="w-full py-3.5 rounded-xl bg-[#14171A] hover:bg-[#FFA4A4] text-[#FCF9EA] hover:text-[#14171A] font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <span>See Courses Under This Budget</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#555E68] font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              <span>No hidden charges. Simple monthly plan.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
