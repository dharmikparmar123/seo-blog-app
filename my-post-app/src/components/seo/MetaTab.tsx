// components/seo/MetaTab.tsx
"use client";
import React from "react";
import { usePostEditor } from "../../context/PostEditorProvider";

export default function MetaTab() {
  const { state, dispatch } = usePostEditor();

  return (
    <div className="space-y-3">
      <div>
        <label className="text-sm font-medium">Title</label>
        <input
          value={state.title}
          onChange={(e) => dispatch({ type: "SET_FIELD", field: "title", value: e.target.value })}
          className="mt-1 w-full rounded border p-2"
          placeholder="Post title"
        />
        <div className="mt-1 text-xs text-slate-400">
          {Math.min(100, Math.round((state.title.length / 60) * 100))}/100 · {state.title.length}/60
        </div>
      </div>

      <div>
        <label className="text-sm font-medium">Description</label>
        <textarea
          value={state.description}
          onChange={(e) =>
            dispatch({ type: "SET_FIELD", field: "description", value: e.target.value })
          }
          rows={3}
          className="mt-1 w-full rounded border p-2"
          placeholder="Meta description"
        />
        <div className="mt-1 text-xs text-slate-400">
          {Math.min(100, Math.round((state.excerpt.length / 200) * 100))}/100 ·{" "}
          {state.excerpt.length}/200
        </div>
      </div>

      <div>
        <label className="text-sm font-medium">Keywords</label>
        <input
          value={(state.keywords || []).join(", ")}
          onChange={(e) =>
            dispatch({
              type: "SET_FIELD",
              field: "keywords",
              value: e.target.value
                .split(",")
                .map((k) => k.trim())
                .filter(Boolean),
            })
          }
          className="mt-1 w-full rounded border p-2"
          placeholder="Keywords separated by commas"
        />
        <div
          className={`mt-1 text-xs ${state.keywords.length ? "text-green-600" : "text-red-500"}`}
        >
          {state.keywords.length > 0 ? "100/100 · added" : "0/100 · 0 keys"}
        </div>
      </div>

      <div>
        <label className="text-sm font-medium">Excerpt</label>
        <textarea
          value={state.excerpt}
          onChange={(e) => dispatch({ type: "SET_FIELD", field: "excerpt", value: e.target.value })}
          rows={3}
          className="mt-1 w-full rounded border p-2"
          placeholder="Excerpt"
        />
        <div className="mt-1 text-xs text-slate-400">60/100 · 200/200</div>
      </div>
    </div>
  );
}
