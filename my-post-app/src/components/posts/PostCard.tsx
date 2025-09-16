"use client";
import React from "react";
import { useRouter } from "next/navigation";

type PostCardProps = {
  post: {
    _id?: string;
    title: string;
    excerpt?: string;
    seoScore?: number;
    isDraft?: boolean;
    createdAt?: string;
  };
  onDelete: (id: string) => void;
};

export default function PostCard({ post, onDelete }: PostCardProps) {
  const router = useRouter();
  const id = post._id;

  return (
    <div className="flex items-start justify-between rounded-lg bg-white p-4 shadow">
      <div className="flex-1">
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-semibold text-slate-600">{post.title || "Untitled"}</h3>
          <div
            className={`rounded px-2 py-0.5 text-xs ${post.isDraft ? "bg-slate-100 text-slate-600" : "bg-emerald-100 text-emerald-700"}`}
          >
            {post.isDraft ? "Draft" : "Published"}
          </div>
        </div>
        <p className="mt-2 text-sm text-slate-600">
          {post.excerpt ? post.excerpt.slice(0, 140) : ""}
        </p>

        <div className="mt-3 flex items-center gap-3 text-xs text-slate-500">
          <span>
            SEO: <span className="font-medium">{post.seoScore ?? 0}/100</span>
          </span>
          <span>•</span>
          <span>{post.createdAt ? new Date(post.createdAt).toLocaleString() : ""}</span>
        </div>
      </div>

      <div className="ml-4 flex flex-col gap-2">
        <button
          onClick={() => router.push(`/posts/${id}`)}
          className="rounded bg-amber-500 px-3 py-1 text-sm text-white"
        >
          Edit
        </button>
        <button onClick={() => id && onDelete(id)} className="rounded border px-3 py-1 text-sm text-slate-600">
          Delete
        </button>
      </div>
    </div>
  );
}
