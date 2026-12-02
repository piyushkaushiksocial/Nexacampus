import { GraduationCap } from "lucide-react";
import Link from "next/link";
import { COUNSELOR_CONTACT } from "@/lib/contact";

export function Footer() {
  return (
    <footer className="border-t border-[#14171A]/[0.08] bg-[#F6F2DE] pt-16 pb-12 text-sm text-[#555E68]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-xl bg-[#BADFDB] flex items-center justify-center text-[#14171A] font-bold">
              <GraduationCap className="w-4 h-4 text-[#14171A]" />
            </div>
            <span className="font-extrabold text-lg text-[#14171A] tracking-tight">Nex Campus</span>
          </div>
          <p className="text-xs leading-relaxed text-[#555E68] mb-6">
            A simple student platform to explore approved courses, compare fees, and talk to friendly counselors for free.
          </p>
          <div className="flex items-center gap-2 text-xs font-bold text-[#14171A] bg-white px-3 py-1.5 rounded-full border border-[#14171A]/10 w-fit shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>2026 Admissions Open</span>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-xs uppercase tracking-wider text-[#14171A] mb-4">Popular Courses</h4>
          <ul className="space-y-2.5 text-xs">
            <li><Link href="/colleges/mba-management-tech" className="hover:text-[#14171A] transition-colors">MBA in Management &amp; Tech</Link></li>
            <li><Link href="/colleges/mca-cloud-ai" className="hover:text-[#14171A] transition-colors">MCA in Cloud &amp; AI</Link></li>
            <li><Link href="/colleges/bba-business-startups" className="hover:text-[#14171A] transition-colors">BBA in Business &amp; Startups</Link></li>
            <li><Link href="/colleges/btech-computer-civil" className="hover:text-[#14171A] transition-colors">B.Tech Engineering</Link></li>
            <li><Link href="/colleges" className="text-[#14171A] font-semibold underline underline-offset-2">See All Courses →</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-xs uppercase tracking-wider text-[#14171A] mb-4">Explore</h4>
          <ul className="space-y-2.5 text-xs">
            <li><Link href="/network" className="hover:text-[#14171A] transition-colors">City Campuses</Link></li>
            <li><Link href="/compare" className="hover:text-[#14171A] transition-colors">Compare Courses</Link></li>
            <li><Link href="/partners" className="hover:text-[#14171A] transition-colors">For Universities</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-xs uppercase tracking-wider text-[#14171A] mb-4">Student Help</h4>
          <ul className="space-y-2.5 text-xs">
            <li><span className="text-[#555E68]">100% Free Counseling</span></li>
            <li><span className="text-[#555E68]">No Spam Calls Promise</span></li>
            <li><span className="text-[#555E68]">UGC Approved Courses Only</span></li>
            <li>
              <a
                href={COUNSELOR_CONTACT.getWhatsAppUrl("Hi! I want free help choosing a course on Nex Campus.")}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#14171A] transition-colors text-emerald-800 font-bold underline underline-offset-2"
              >
                Talk to our counselors →
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between border-t border-[#14171A]/[0.08] pt-8 text-xs text-[#8A929B]">
        <p>© 2026 Nex Campus. Helping students find the right course.</p>
        <div className="flex gap-4 mt-4 md:mt-0 items-center">
          <span className="px-2.5 py-1 rounded bg-[#BADFDB]/40 text-[#14171A] font-medium text-[11px]">Free Guidance</span>
          <span>•</span>
          <span className="px-2.5 py-1 rounded bg-[#FFA4A4]/40 text-[#14171A] font-medium text-[11px]">UGC Approved Info</span>
        </div>
      </div>
    </footer>
  );
}
