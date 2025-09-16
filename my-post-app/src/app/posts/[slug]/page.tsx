import Editor from "@/components/editor/Editor";
import TopBar from "@/components/editor/TopBar";
import MediaManagerCard from "@/components/media/MediaManagerCard";
import SEOCard from "@/components/seo/SEOCard";
import { PostEditorProvider } from "@/context/PostEditorProvider";
import React from "react";

export default function AdminPostEditorPage({ params }: { params: { slug?: string } }) {
  const slug = params?.slug ?? "new";
  return (
    <PostEditorProvider slug={slug}>
      <div className="min-h-screen bg-slate-50 p-6 text-slate-600">
        <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-6">
          <div className="col-span-8 flex flex-col rounded-lg bg-white shadow">
            <TopBar />
            <Editor />
          </div>

          <aside className="col-span-4 space-y-4">
            <SEOCard />
            <MediaManagerCard />
          </aside>
        </div>
      </div>
    </PostEditorProvider>
  );
}
