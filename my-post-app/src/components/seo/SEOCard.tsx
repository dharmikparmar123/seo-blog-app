// components/seo/SEOCard.tsx
"use client";

import React, { useState } from "react";
import TabNav, { TabKey } from "./TabNav";
import MetaTab from "./MetaTab";
import SocialTab from "./SocialTab";
import AnalysisTab from "./AnalysisTab";
import { usePostEditor } from "../../context/PostEditorProvider";

export default function SEOCard() {
  const { state } = usePostEditor();
  const [active, setActive] = useState<TabKey>("meta");
  
  // ensure score between 0..100
  const score = Math.max(0, Math.min(100, state.seoScore ?? 0));

  // human readable label
  const label = score >= 80 ? "Excellent" : score >= 60 ? "Good" : score >= 40 ? "Fair" : "Poor";

  // color for label (simple mapping)
  const labelColor =
    label === "Excellent"
      ? "text-green-700 bg-green-100"
      : label === "Good"
        ? "text-amber-700 bg-amber-100"
        : label === "Fair"
          ? "text-amber-600 bg-amber-50"
          : "text-red-700 bg-red-100";

  return (
    <div className="rounded-lg bg-white p-4 shadow">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold">SEO & Analysis</h3>
          <div className="mt-1 text-xs text-slate-500">Overall Score</div>
        </div>

        <div className="flex flex-col items-end">
          <div className="rounded bg-amber-400 px-2 py-1 text-sm font-semibold text-white">
            {score}/100
          </div>
          <div className={`mt-1 rounded px-2 py-0.5 text-xs font-medium ${labelColor}`}>
            {label}
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-3">
        <div className="h-2 w-full overflow-hidden rounded bg-slate-100">
          <div className="h-2 bg-amber-400 transition-all" style={{ width: `${score}%` }} />
        </div>

        {/* labels under the bar */}
        <div className="mt-2 flex justify-between px-1 text-xs text-slate-400">
          <span>Poor</span>
          <span>Fair</span>
          <span>Good</span>
          <span>Excellent</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-3">
        <TabNav active={active} onChange={setActive} />
      </div>

      {/* Tab content */}
      <div className="mt-3">
        {active === "meta" && <MetaTab />}
        {active === "social" && <SocialTab />}
        {active === "analysis" && <AnalysisTab />}
      </div>
    </div>
  );
}
