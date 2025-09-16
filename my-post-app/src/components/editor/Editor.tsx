// components/editor/Editor.tsx
"use client";
import React from "react";
import { usePostEditor } from "../../context/PostEditorProvider";
import RichTextEditor from "./RichTextEditor";

export default function Editor() {
  const { state, dispatch } = usePostEditor();
  return (
    <div className="p-4">
      <input
        value={state.title}
        onChange={(e) => dispatch({ type: "SET_FIELD", field: "title", value: e.target.value })}
        placeholder="Post title"
        className="mb-3 w-full rounded border p-2 text-xl font-semibold"
      />

      <div className="rich-editor mb-4">
        <RichTextEditor
          value={state.content}
          onChange={(val) => dispatch({ type: "SET_FIELD", field: "content", value: val })}
        />
      </div>
    </div>
  );
}
