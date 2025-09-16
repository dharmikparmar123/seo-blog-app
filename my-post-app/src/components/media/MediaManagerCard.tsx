"use client";
import React from "react";
import { usePostEditor } from "../../context/PostEditorProvider";

export default function MediaManagerCard() {
  const { state, dispatch } = usePostEditor();

  return (
    <div className="rounded-lg bg-white p-4 shadow">
      <div className="flex items-center justify-between">
        <h4 className="font-semibold">Media Manager</h4>
        <div className="text-sm text-gray-500">{state.featuredImage ? "1 image" : "0 images"}</div>
      </div>

      <div className="mt-3">
        <div className="font-medium">Featured Image</div>
        <div className="mt-2 flex h-32 items-center justify-center overflow-hidden rounded border-2 border-dashed">
          {state.featuredImage ? (
            <img src={state.featuredImage} alt="featured" className="h-full w-full object-cover" />
          ) : (
            <div className="text-sm text-gray-400">No featured image</div>
          )}
        </div>

        <div className="mt-3">
          <div className="font-medium">Gallery</div>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {state.gallery.length ? (
              state.gallery.map((g, i) => (
                <div key={i} className="h-20 overflow-hidden rounded bg-slate-100">
                  <img src={g} alt={`g-${i}`} className="h-full w-full object-cover" />
                </div>
              ))
            ) : (
              <div className="col-span-3 text-sm text-gray-400">No gallery images</div>
            )}
          </div>
        </div>

        <div className="mt-3 flex gap-2">
          <button
            onClick={() => dispatch({ type: "SET_FEATURED", url: "https://picsum.photos/600/300" })}
            className="rounded border px-3 py-2"
          >
            + Add Image
          </button>
          <button
            onClick={() =>
              dispatch({
                type: "ADD_GALLERY",
                url: `https://picsum.photos/200/200?${Math.random()}`,
              })
            }
            className="rounded border px-3 py-2"
          >
            + Add Gallery
          </button>
        </div>
      </div>
    </div>
  );
}
