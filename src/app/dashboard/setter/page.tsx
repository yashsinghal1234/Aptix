"use client";
import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { AddQuestionForm } from "@/components/AddQuestionForm";
import { BulkUploadCSV } from "@/components/BulkUploadCSV";
import { BulkUploadText } from "@/components/BulkUploadText";
import { QuickQuestionGrid } from "@/components/QuickQuestionGrid";
import { Flower } from "@/components/owner/OpsPanels";

function StudioBody() {
  const [activeTab, setActiveTab] = useState<"GRID" | "MANUAL" | "PASTE" | "CSV">("MANUAL");
  const searchParams = useSearchParams();
  const defaultSubject = searchParams.get("subject") || undefined;

  const tabs = [
    { k: "GRID" as const, label: "QUICK GRID" },
    { k: "MANUAL" as const, label: "MANUAL ENTRY" },
    { k: "PASTE" as const, label: "PASTE & PARSE" },
    { k: "CSV" as const, label: "BULK UPLOAD" },
  ];

  return (
    <div className="max-w-[1440px] mx-auto space-y-4 pb-8">
      <div className="flex items-start justify-between gap-6 px-1 pt-1">
        <div>
          <p className="text-[10px] font-bold tracking-[0.22em] text-lime-200/80 mb-3">QUESTION STUDIO / Q-DRAFT</p>
          <h1 className="text-3xl sm:text-[40px] font-black text-white tracking-tight leading-none">
            Make every question count<span className="text-lime-300">.</span>
          </h1>
          <p className="text-[13px] text-neutral-400 mt-2.5">
            Author, validate, review. Sending an item queues it for approval.
          </p>
        </div>
        <Flower className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 mt-1" />
      </div>

      <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-1.5 px-1">
        {tabs.map((t) => (
          <button
            key={t.k}
            onClick={() => setActiveTab(t.k)}
            className={`text-[10px] font-black tracking-[0.12em] rounded-lg px-3.5 py-2.5 sm:py-2 border transition-all text-center ${
              activeTab === t.k
                ? "text-black bg-lime-300 border-lime-300"
                : "text-neutral-400 bg-white/[0.04] border-white/10 hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === "GRID" && <QuickQuestionGrid defaultSubject={defaultSubject} />}
      {activeTab === "MANUAL" && <AddQuestionForm defaultSubject={defaultSubject} />}
      {activeTab === "PASTE" && <BulkUploadText />}
      {activeTab === "CSV" && <BulkUploadCSV />}
    </div>
  );
}

export default function SetterDashboard() {
  return (
    <Suspense>
      <StudioBody />
    </Suspense>
  );
}
