# ⚛️ Blog Post Frontend (Next.js 15 + TailwindCSS + ShadCN UI)

A **Next.js 15 (App Router)** frontend with **TailwindCSS**, **ShadCN UI**, and **Axios**.  
It connects with the Express + MongoDB backend to manage blog posts (create, edit, delete, SEO scoring).  
The code is kept simple but SRP-friendly, perfect for interviews.

---

## 🚀 Tech Stack

- **Next.js 15 (App Router)** – modern React framework
- **TailwindCSS** – utility-first CSS
- **ShadCN UI** – ready-made UI components
- **Axios** – API calls to backend
- **React-Quill** – rich text editor
- **TypeScript** – type safety

---

## 📦 Installation

```bash
npm install
npm run dev
```

Project runs at: `http://localhost:3000`

---

## 🗂️ Project Structure

```
src/
  app/
    posts/
    page.tsx              # Post list page
    [slug]/
        page.tsx            # Editor page (new/edit)
  components/
    editor/
      Editor.tsx              # Title + Rich text content
      RichTextEditor.tsx      # ReactQuill editor wrapper
      TopBar.tsx              # Save/Publish buttons + Unsaved/Saved badge
    seo/
      SEOCard.tsx             # SEO score + Tabs
      TabNav.tsx              # Tab navigation
      MetaTab.tsx             # SEO title, description, keywords
      SocialTab.tsx           # Social preview fields
      AnalysisTab.tsx         # Content length, readability
    posts/
      PostList.tsx            # List of posts
      PostCard.tsx            # Individual post item card
  context/
    PostEditorProvider.tsx    # Central editor state & save/publish logic
  lib/
    axios.ts                  # Axios instance (baseURL for backend)
```

---

## 📑 Pages Flow

- `/admin/posts` → **Post list page**  
  - Fetches posts from backend (`GET /api/posts`).  
  - Shows cards with title, excerpt, SEO score.  
  - Buttons: Edit (→ `/admin/posts/:id`), Delete, Create.  

- `/admin/posts/new` → **New Post Editor**  
  - Starts with empty state.  
  - Save Draft = `POST /api/posts`.  
  - After save, redirects to `/admin/posts/:id`.  

- `/admin/posts/:id` → **Edit Post Editor**  
  - Loads post by id (`GET /api/posts/:id`).  
  - Save Draft = `PUT /api/posts/:id`.  
  - Publish = `PUT /api/posts/:id/publish`.  

---

## 📝 Editor Flow

### TopBar
- Shows **Unsaved** badge if user typed but hasn’t saved.  
- After save → badge changes to **Saved**.  
- SEO Score shown (live).  

### Editor.tsx
- Input for Title.  
- RichTextEditor for post body (ReactQuill).  

### RichTextEditor.tsx
- Uses `dynamic import` (`ssr: false`) to avoid SSR issues with ReactQuill.  
- Editor height styled via CSS (`.ql-container { min-height: 300px; }`).  

---

## 🔍 SEO & Analysis (Core Feature)

SEO is auto-calculated whenever user edits fields.  

### Calculation Logic

- **Title length (max 60 chars)**  
  Score = `(title.length / 60) * 100` (capped at 100)  
  Display: `score/100 · length/60`  

- **Description length (max 160 chars)**  
  Score = `(desc.length / 160) * 100`  
  Display: `score/100 · length/160`  

- **Excerpt length (max 200 chars)**  
  Score = `(excerpt.length / 200) * 100`  
  Display: `score/100 · length/200`  

- **Keywords**  
  If at least 1 keyword → 100/100, else 0/100.  

- **Content length (target 500 words)**  
  Strip HTML → count words.  
  Score = `(words / 500) * 100` (capped at 100).  
  Display: `score/100 · words/500`.  

- **Overall Score**  
  Average of all field scores.  
  - <40 = Poor  
  - 40–59 = Fair  
  - 60–79 = Good  
  - 80+ = Excellent  

### Example

If:  
- Title = 22/60 → 37% → 40/100  
- Description = 160/160 → 100/100  
- Excerpt = 120/200 → 60% → 60/100  
- Keywords = added → 100/100  
- Content = 300/500 words → 60% → 60/100  

Overall = (40+100+60+100+60) / 5 = **72 → Good**  

---

## 📑 Components (Key Ones)

- **SEOCard.tsx** → Displays overall SEO score, progress bar, labels (Poor/Fair/Good/Excellent), and tabs for Meta/Social/Analysis.  
- **TabNav.tsx** → Switch between Meta, Social, Analysis tabs.  
- **MetaTab.tsx** → Fields: Title, Description, Excerpt, Keywords. Shows length counters.  
- **SocialTab.tsx** → Fields: Social preview image, title, description.  
- **AnalysisTab.tsx** → Shows content word count and score.  

---

## 📦 Libraries Used

- `react-quill` → Rich text editor.  
- `next/dynamic` → For client-only import of ReactQuill.  
- `tailwindcss` → Styling.  
- `shadcn/ui` → Tabs, cards, buttons.  
- `axios` → For API calls.  
- `framer-motion` (optional, if animations used).  

---

## 📝 Interview Explanation

- **Architecture**:  
  SRP — each component (Editor, SEOCard, PostList, etc.) has a single responsibility.  
- **State Management**:  
  `PostEditorProvider` keeps editor state (`title, content, seoScore, dirty`).  
- **Dirty flag**:  
  Marks Unsaved when user edits. Clears on save.  
- **SEO Score**:  
  Calculated automatically whenever title/desc/content/keywords change.  
- **Tabs**:  
  SEO details split into **Meta, Social, Analysis** tabs (like a real CMS).  
- **Flow**:  
  Posts list → click Edit → Editor loads post → make changes → Save Draft → SEO score updates.  

This is easy to demo & explain in interview: “I built a mini CMS with SEO insights. Each part is modular, and I calculate SEO health score live based on industry best practices.”
