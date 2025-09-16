// components/seo/AnalysisTab.tsx
"use client";
import React from "react";
import { usePostEditor } from "../../context/PostEditorProvider";

export default function AnalysisTab() {
  const { state } = usePostEditor();
  const score = state.seoScore || 64;

  const text = state.content ? state.content.replace(/<[^>]+>/g, "") : "";
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="space-y-3">
      <div className="text-sm font-medium">Content Analysis</div>

      <div className="rounded border bg-white p-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium">Content Length</div>
            <div className="text-xs text-slate-500">{wordCount} words</div>
          </div>
          <div className="rounded bg-emerald-600 px-2 py-1 text-sm text-white">
            {Math.min(100, Math.round((wordCount / 500) * 100))}/100
          </div>
        </div>
      </div>

      <div className="rounded border bg-white p-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium">Keyword Usage</div>
            <div className="text-xs text-slate-500">Add spiritual keywords</div>
          </div>
          <div className="rounded bg-amber-400 px-2 py-1 text-sm text-white">Improve</div>
        </div>
      </div>

      <div className="text-xs text-slate-400">Overall SEO score: {score}/100</div>
    </div>
  );
}
