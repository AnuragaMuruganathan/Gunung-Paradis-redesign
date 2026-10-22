"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { scrollToId } from "@/lib/scroll";

type Enquiry = { topic: string; setTopic: (topic: string) => void; enquire: (topic: string) => void };

const EnquiryContext = createContext<Enquiry | null>(null);

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [topic, setTopic] = useState("");

  const enquire = useCallback((next: string) => {
    setTopic(next);
    scrollToId("contact");
    window.setTimeout(() => document.getElementById("enquiry-name")?.focus({ preventScroll: true }), 900);
  }, []);

  return <EnquiryContext.Provider value={{ topic, setTopic, enquire }}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return ctx;
}
