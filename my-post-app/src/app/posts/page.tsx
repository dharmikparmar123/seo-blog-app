import PostList from "@/components/posts/PostList";
import React from "react";

export const metadata = {
  title: "Admin - Posts",
};

export default function PostsPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-[1100px]">
        <PostList />
      </div>
    </div>
  );
}
