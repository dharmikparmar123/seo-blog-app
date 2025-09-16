// components/seo/TabNav.tsx
"use client";
import React from "react";

export type TabKey = "meta" | "social" | "analysis";

export default function TabNav({
  active,
  onChange,
}: {
  active: TabKey;
  onChange: (k: TabKey) => void;
}) {
  const tabs: { key: TabKey; label: string; icon?: React.ReactNode }[] = [
    { key: "meta", label: "Meta" },
    { key: "social", label: "Social" },
    { key: "analysis", label: "Analysis" },
  ];

  return (
    <div className="flex gap-2">
      {tabs.map((t) => {
        const isActive = t.key === active;
        return (
          <button
            key={t.key}
            onClick={() => onChange(t.key)}
            className={`rounded-md px-3 py-1 text-sm font-medium transition ${
              isActive ? "bg-emerald-600 text-white shadow" : "border bg-white text-slate-600"
            }`}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
