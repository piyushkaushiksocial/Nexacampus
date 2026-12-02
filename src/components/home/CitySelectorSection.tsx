"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { sound } from "@/lib/sound";

interface CityItem {
  name: string;
  tagline: string;
  programsLabel: string;
  image: string;
  accent: string;
}

const CITIES: CityItem[] = [
  {
    name: "Bangalore",
    tagline: "India's Tech & Startup Capital",
    programsLabel: "IT, AI, BBA & MBA",
    image: "/images/tech-learning.jpg",
    accent: "from-emerald-900/80 via-emerald-900/30 to-transparent",
  },
  {
    name: "Delhi",
    tagline: "Top Hub for Business & Law",
    programsLabel: "MBA, Law, Commerce",
    image: "/images/university-boardroom.jpg",
    accent: "from-rose-950/80 via-rose-900/30 to-transparent",
  },
  {
    name: "Mumbai",
    tagline: "Finance, Media & Corporate Hub",
    programsLabel: "Finance, MBA, BBA",
    image: "/images/campus-architecture.jpg",
    accent: "from-slate-950/80 via-slate-900/30 to-transparent",
  },
  {
    name: "Chennai",
    tagline: "Engineering & Science Center",
    programsLabel: "B.Tech, CS, Commerce",
    image: "/images/hero-student.jpg",
    accent: "from-teal-950/80 via-teal-900/30 to-transparent",
  },
  {
    name: "Jaipur",
    tagline: "Modern Green Residential Campuses",
    programsLabel: "MCA, B.Tech, Design",
    image: "/images/campus-architecture.jpg",
    accent: "from-amber-950/80 via-amber-900/30 to-transparent",
  },
  {
    name: "Pune",
    tagline: "Student City for Tech & Management",
    programsLabel: "Operations, MBA, IT",
    image: "/images/tech-learning.jpg",
    accent: "from-indigo-950/80 via-indigo-900/30 to-transparent",
  },
  {
    name: "Dehradun",
    tagline: "Peaceful Hills & Engineering Labs",
    programsLabel: "B.Tech, Science, BBA",
    image: "/images/campus-architecture.jpg",
    accent: "from-cyan-950/80 via-cyan-900/30 to-transparent",
  },
];

export function CitySelectorSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollBy = (offset: number) => {
    sound.tick();
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto border-b border-[#14171A]/[0.08]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#14171A] bg-[#BADFDB] px-3.5 py-1 rounded-full border border-[#14171A]/10 mb-2">
            <MapPin className="w-3.5 h-3.5" />
            Study Where You Want
          </span>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#14171A]">
            Pick Your Dream College City
          </h2>
          <p className="text-[#555E68] text-sm mt-1 font-medium">
            Tap any city below to see courses and campus options in that area.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => scrollBy(-320)}
            aria-label="Scroll cities left"
            className="w-10 h-10 rounded-full bg-white border border-[#14171A]/15 hover:bg-[#BADFDB] flex items-center justify-center text-[#14171A] shadow-xs transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scrollBy(320)}
            aria-label="Scroll cities right"
            className="w-10 h-10 rounded-full bg-white border border-[#14171A]/15 hover:bg-[#FFA4A4] flex items-center justify-center text-[#14171A] shadow-xs transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {CITIES.map((city, idx) => (
          <motion.div
            key={city.name}
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className="min-w-[250px] sm:min-w-[270px] snap-start"
          >
            <Link
              href={`/network?city=${encodeURIComponent(city.name)}`}
              onClick={() => sound.tick()}
              className="group block relative h-56 rounded-3xl overflow-hidden border-2 border-[#14171A]/10 bg-white shadow-sm hover:shadow-lg transition-all"
            >
              <Image
                src={city.image}
                alt={`Study in ${city.name}`}
                fill
                sizes="280px"
                className="object-cover group-hover:scale-108 transition-transform duration-700"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${city.accent}`} />

              <div className="absolute top-3.5 left-3.5">
                <span className="px-2.5 py-1 rounded-full bg-white/95 text-[#14171A] text-[10px] font-bold shadow-xs">
                  {city.programsLabel}
                </span>
              </div>

              <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/90 group-hover:bg-[#FFA4A4] flex items-center justify-center text-[#14171A] transition-colors shadow-xs">
                <ArrowUpRight className="w-4 h-4" />
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="text-xl font-black tracking-tight flex items-center gap-1.5">
                  {city.name}
                </h3>
                <p className="text-xs text-white/85 font-medium mt-0.5">
                  {city.tagline}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
