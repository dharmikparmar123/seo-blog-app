export type PostState = {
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
