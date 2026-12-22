"use client";

import { useState, type ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { VayoraAssistant } from "./VayoraAssistant";

export function SiteShell({ children }: { children: ReactNode }) {
  const [assistantOpen, setAssistantOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#faf6ef]">
      <Navbar onOpenConcierge={() => setAssistantOpen(true)} />
      <main id="main-content" className="flex-1 pt-[84px] sm:pt-[92px]">
        {children}
      </main>
      <Footer />
      <VayoraAssistant open={assistantOpen} onOpenChange={setAssistantOpen} />
    </div>
  );
}
