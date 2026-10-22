"use client";

import { ArrowUpRight } from "lucide-react";
import { useEnquiry } from "@/components/EnquiryContext";

export default function EnquireLink({ topic, label = "Book a treatment" }: { topic: string; label?: string }) {
  const { enquire } = useEnquiry();
  return (
    <button
      type="button"
      onClick={() => enquire(topic)}
      className="group inline-flex min-h-11 cursor-pointer items-center gap-1.5 font-bold tracking-wider text-indigo uppercase"
    >
      {label}
      <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </button>
  );
}
