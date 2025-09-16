// components/editor/TopBar.tsx
"use client";
import React, { useState } from "react";
import { usePostEditor } from "../../context/PostEditorProvider";
import { useRouter } from "next/navigation";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function TopBar({ slugProp }: { slugProp?: string }) {
  const { save, publish, state } = usePostEditor();
  const router = useRouter();
  const [savingLocal, setSavingLocal] = useState(false);

  // slugProp is optional; pass params.slug from page if you want
  async function handleSave() {
    setSavingLocal(true);
    try {
      const res = await save();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if (res && (res as any)._id) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        router.replace(`/posts/${(res as any)._id}`);
      }
    } catch (err) {
      console.error("Save error", err);
      alert("Save failed");
    } finally {
      setSavingLocal(false);
    }
  }

  return (
    <div className="flex items-center justify-between border-b bg-white p-4">
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-semibold text-slate-600">Edit Post</h1>
        {state.dirty ? (
          <span className="rounded bg-amber-50 px-2 py-1 text-xs text-amber-700">Unsaved</span>
        ) : (
          <span className="rounded px-2 py-1 text-xs text-slate-400">Saved</span>
        )}
        <span className="text-sm text-gray-500">SEO: {state.seoScore}/100</span>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={handleSave}
          disabled={state.saving || savingLocal}
          className="rounded-md bg-amber-500 px-3 py-2 text-sm text-white"
        >
          Save Draft
        </button>
        <button
          onClick={publish}
          disabled={state.saving}
          className="rounded-md bg-green-600 px-3 py-2 text-sm text-white"
        >
          Update & Publish
        </button>
      </div>
    </div>
  );
}
