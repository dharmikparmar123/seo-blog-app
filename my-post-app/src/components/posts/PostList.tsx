// components/posts/PostList.tsx
"use client";
import React, { useEffect, useState } from "react";
import api from "../../lib/axios";
import PostCard from "./PostCard";
import { useRouter } from "next/navigation";

type Post = {
  _id: string;
  title: string;
  excerpt?: string;
  seoScore?: number;
  isDraft?: boolean;
  createdAt?: string;
};

export default function PostList() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function loadPosts() {
    setLoading(true);
    try {
      const res = await api.get("/posts"); // GET /api/posts
      setPosts(res.data || []);
    } catch (err) {
      console.error("Failed to fetch posts", err);
      // optionally show toast
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPosts();
  }, []);

  async function handleDelete(id: string) {
    if (!confirm("Delete this post? This action cannot be undone.")) return;
    try {
      await api.delete(`/posts/${id}`);
      // local optimistic remove
      setPosts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Delete failed", err);
      alert("Delete failed");
    }
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-slate-600">All Posts</h2>
        <div className="flex gap-2">
          <button
            onClick={() => router.push("/posts/new")}
            className="rounded bg-emerald-600 px-4 py-2 text-white"
          >
            + Create Post
          </button>
          <button onClick={loadPosts} className="rounded border px-3 py-2 text-slate-600">
            Refresh
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-sm text-slate-500">Loading posts…</div>
      ) : posts.length === 0 ? (
        <div className="text-sm text-slate-500">No posts yet. Click Create Post.</div>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
