// components/seo/SocialTab.tsx
"use client";
import React from "react";
import { usePostEditor } from "../../context/PostEditorProvider";

export default function SocialTab() {
  const { state } = usePostEditor();
  const title = state.title || "Life About Ghatotkacha";
  const desc = (state.description || "In the rich tapestry of Indian mythology...").slice(0, 200);

  return (
    <div className="space-y-3">
      <div>
        <div className="text-sm font-medium">Social Preview</div>
        <div className="mt-2 rounded bg-slate-50 p-3">
          <div className="font-semibold text-amber-600">{title}</div>
          <div className="mt-2 text-sm text-slate-600">{desc}</div>
          <div className="mt-3 text-xs text-slate-400">http://localhost:3000</div>
        </div>
      </div>

      <div>
        <div className="text-sm font-medium">Featured image (social)</div>
        <div className="mt-2 flex h-24 items-center justify-center overflow-hidden rounded border bg-white">
          {state.featuredImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={state.featuredImage} alt="featured" className="h-full w-full object-cover" />
          ) : (
            <div className="text-sm text-slate-400">No image set</div>
          )}
        </div>
      </div>
    </div>
  );
}
