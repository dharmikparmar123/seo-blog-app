// context/PostEditorProvider.tsx
"use client";

import React, { createContext, useContext, useReducer, useEffect } from "react";
import api from "../lib/axios";

/**
 * Simple PostEditorProvider
 * - Keeps post editing state
 * - Marks editor dirty on user edits
 * - Clears dirty after successful save/publish or load
 * - save() and publish() return the created/updated post (Promise<any>)
 */

/* -------------------- Types -------------------- */

type PostState = {
  title: string;
  content: string;
  description: string;
  excerpt: string;
  keywords: string[];
  featuredImage: string | null;
  gallery: string[];
  seoScore: number;
  saving: boolean;
  dirty: boolean;
};

type Action =
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  | { type: "SET_FIELD"; field: keyof PostState; value: any }
  | { type: "SET_SEO"; score: number }
  | { type: "ADD_GALLERY"; url: string }
  | { type: "REMOVE_GALLERY"; index: number }
  | { type: "SET_FEATURED"; url: string | null }
  | { type: "SET_SAVING"; value: boolean }
  | { type: "RESET"; payload: Partial<PostState> }
  | { type: "SET_DIRTY"; value: boolean };

/* -------------------- Initial State -------------------- */

const initialState: PostState = {
  title: "",
  content: "",
  description: "",
  excerpt: "",
  keywords: [],
  featuredImage: null,
  gallery: [],
  seoScore: 0,
  saving: false,
  dirty: false,
};

/* -------------------- Reducer -------------------- */

function reducer(state: PostState, action: Action): PostState {
  switch (action.type) {
    case "SET_FIELD":
      // Any normal field change marks editor dirty
      return { ...state, [action.field]: action.value, dirty: true };

    case "SET_SEO":
      return { ...state, seoScore: action.score };

    case "ADD_GALLERY":
      return { ...state, gallery: [...state.gallery, action.url], dirty: true };

    case "REMOVE_GALLERY":
      return { ...state, gallery: state.gallery.filter((_, i) => i !== action.index), dirty: true };

    case "SET_FEATURED":
      return { ...state, featuredImage: action.url, dirty: true };

    case "SET_SAVING":
      return { ...state, saving: action.value };

    case "RESET":
      // When loading a post (or resetting after save), clear dirty
      return { ...state, ...action.payload, dirty: false };

    case "SET_DIRTY":
      // Explicit control over dirty flag
      return { ...state, dirty: action.value };

    default:
      return state;
  }
}

/* -------------------- Context -------------------- */

const PostEditorContext = createContext<{
  state: PostState;
  dispatch: React.Dispatch<Action>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  save: () => Promise<any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  publish: () => Promise<any>;
}>({
  state: initialState,
  dispatch: () => null,
  save: async () => null,
  publish: async () => null,
});

/* -------------------- Provider -------------------- */

export function PostEditorProvider({
  children,
  slug,
}: {
  children: React.ReactNode;
  slug?: string;
}) {
  const [state, dispatch] = useReducer(reducer, initialState);
   useEffect(() => {
  // helper: strip HTML tags from rich text content
  const stripHtml = (html = "") => {
    try {
      return html.replace(/<[^>]+>/g, " ");
    } catch {
      return html;
    }
  };
 
  const title = state.title || "";
  const description = state.description || "";
  const excerpt = state.excerpt || "";
  const keywords = state.keywords || [];
  const contentHtml = state.content || "";
 
  // Title score (target max 60 chars)
  const titleScore = title.length > 0 ? Math.min(100, Math.round((title.length / 60) * 100)) : 0;
 
  // Description score (target max 160 chars)
  const descScore = description.length > 0 ? Math.min(100, Math.round((description.length / 160) * 100)) : 0;
 
  // Excerpt score (target max 200 chars)
  const excerptScore = excerpt.length > 0 ? Math.min(100, Math.round((excerpt.length / 200) * 100)) : 0;
 
  // Keywords score (simple: 100 if any keyword present)
  const keywordsScore = Array.isArray(keywords) && keywords.length > 0 ? 100 : 0;
 
  // Content length score (target 500 words)
  const plain = stripHtml(contentHtml).trim();
  const words = plain.length === 0 ? 0 : plain.split(/\s+/).filter(Boolean).length;
  const contentScore = words > 0 ? Math.min(100, Math.round((words / 500) * 100)) : 0;
 
  // average the scores (use only the five metrics)
  const scores = [titleScore, descScore, excerptScore, keywordsScore, contentScore];
  const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
 
  // only dispatch if different to avoid needless reducer updates
  if (state.seoScore !== avg) {
    dispatch({ type: "SET_SEO", score: avg });
  }
}, [state.title, state.description, state.excerpt, state.keywords, state.content]);
  // Load post when slug provided (skip when 'new')
  useEffect(() => {
    let mounted = true;
    async function load() {
      if (!slug || slug === "new") {
        // fresh new post - ensure dirty is false
        dispatch({ type: "SET_DIRTY", value: false });
        return;
      }
      try {
        const res = await api.get(`/posts/${slug}`);
        if (!mounted) return;
        const data = res.data || {};
        dispatch({
          type: "RESET",
          payload: {
            title: data.title || "",
            content: data.content || "",
            description: data.description || "",
            excerpt: data.excerpt || "",
            keywords: data.keywords || [],
            featuredImage: data.featuredImage || null,
            gallery: data.gallery || [],
            seoScore: data.seoScore || 0,
          },
        });
      } catch (err) {
        console.error("Load post failed", err);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, [slug]);

  // Save (create or update) - returns created/updated post
  async function save() {
    dispatch({ type: "SET_SAVING", value: true });
    try {
      if (slug && slug !== "new") {
        const res = await api.put(`/posts/${slug}`, {
          title: state.title,
          content: state.content,
          description: state.description,
          excerpt: state.excerpt,
          keywords: state.keywords,
          featuredImage: state.featuredImage,
          gallery: state.gallery,
          seoScore: state.seoScore,
          isDraft: true,
        });
        const updated = res.data;
        // clear dirty immediately after successful save
        dispatch({ type: "SET_DIRTY", value: false });
        // also sync state with returned data (optional, but safe)
        dispatch({
          type: "RESET",
          payload: {
            title: updated.title,
            content: updated.content,
            description: updated.description,
            excerpt: updated.excerpt,
            keywords: updated.keywords,
            featuredImage: updated.featuredImage,
            gallery: updated.gallery,
            seoScore: updated.seoScore,
          },
        });
        return updated;
      } else {
        const res = await api.post("/posts", {
          title: state.title,
          content: state.content,
          description: state.description,
          excerpt: state.excerpt,
          keywords: state.keywords,
          featuredImage: state.featuredImage,
          gallery: state.gallery,
          seoScore: state.seoScore,
          isDraft: true,
        });
        const created = res.data;
        // clear dirty immediately for new record too
        dispatch({ type: "SET_DIRTY", value: false });
        // sync returned values (optional)
        dispatch({
          type: "RESET",
          payload: {
            title: created.title,
            content: created.content,
            description: created.description,
            excerpt: created.excerpt,
            keywords: created.keywords,
            featuredImage: created.featuredImage,
            gallery: created.gallery,
            seoScore: created.seoScore,
          },
        });
        return created;
      }
    } catch (err) {
      console.error("Save failed", err);
      throw err;
    } finally {
      dispatch({ type: "SET_SAVING", value: false });
    }
  }

  // Publish - returns published post
  async function publish() {
    dispatch({ type: "SET_SAVING", value: true });
    try {
      if (slug && slug !== "new") {
        const res = await api.put(`/posts/${slug}/publish`);
        const published = res.data;
        dispatch({ type: "SET_DIRTY", value: false });
        dispatch({
          type: "RESET",
          payload: {
            title: published.title,
            content: published.content,
            description: published.description,
            excerpt: published.excerpt,
            keywords: published.keywords,
            featuredImage: published.featuredImage,
            gallery: published.gallery,
            seoScore: published.seoScore,
          },
        });
        return published;
      } else {
        // If publishing a new post, create with isDraft: false
        const res = await api.post("/posts", {
          title: state.title,
          content: state.content,
          description: state.description,
          excerpt: state.excerpt,
          keywords: state.keywords,
          featuredImage: state.featuredImage,
          gallery: state.gallery,
          seoScore: state.seoScore,
          isDraft: false,
        });
        const created = res.data;
        dispatch({ type: "SET_DIRTY", value: false });
        dispatch({
          type: "RESET",
          payload: {
            title: created.title,
            content: created.content,
            description: created.description,
            excerpt: created.excerpt,
            keywords: created.keywords,
            featuredImage: created.featuredImage,
            gallery: created.gallery,
            seoScore: created.seoScore,
          },
        });
        return created;
      }
    } catch (err) {
      console.error("Publish failed", err);
      throw err;
    } finally {
      dispatch({ type: "SET_SAVING", value: false });
    }
  }

  return (
    <PostEditorContext.Provider value={{ state, dispatch, save, publish }}>
      {children}
    </PostEditorContext.Provider>
  );
}

/* -------------------- Hook -------------------- */

export function usePostEditor() {
  return useContext(PostEditorContext);
}
