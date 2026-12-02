import type { Metadata } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { CompareProvider } from "@/context/CompareContext";
import { AudienceProvider } from "@/context/AudienceContext";
import { NexaChatbot } from "@/components/chat/NexaChatbot";
import { TimedContactPopup } from "@/components/leads/TimedContactPopup";

export const metadata: Metadata = {
  title: "Nex Campus | Find the Right College & Course",
  description:
    "Explore UGC-approved degrees, compare fees and monthly EMIs, and talk to our counselors for free.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-[#FCF9EA] text-[#14171A] selection:bg-[#BADFDB] selection:text-[#14171A]">
        <AudienceProvider>
          <CompareProvider>
            <SmoothScrollProvider>
              {children}
              <NexaChatbot />
              <TimedContactPopup />
            </SmoothScrollProvider>
          </CompareProvider>
        </AudienceProvider>
      </body>
    </html>
  );
}
