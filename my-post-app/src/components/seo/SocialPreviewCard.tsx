// components/seo/SocialPreviewCard.tsx
"use client";
import React from "react";
import { usePostEditor } from "../../context/PostEditorProvider";

export default function SocialPreviewCard() {
  const { state } = usePostEditor();
  const title = state.title || "Life About Ghatotkacha";
  const desc = (state.description || "In the rich tapestry of Indian mythology...").slice(0, 200);
  return (
    <div className="rounded-lg bg-white p-4 shadow">
      <h4 className="font-semibold">Social Media Preview</h4>
      <div className="mt-3 rounded bg-slate-50 p-3">
        <div className="font-semibold text-amber-600">{title}</div>
        <div className="mt-2 text-sm text-slate-600">{desc}</div>
        <div className="mt-3 text-xs text-slate-400">http://localhost:3000</div>
      </div>
    </div>
  );
}
