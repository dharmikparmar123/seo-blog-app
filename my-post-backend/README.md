# 📝 Blog Post Backend (Express + MongoDB)

A simple **Express.js + MongoDB** backend for managing blog posts with SEO fields.  
This setup follows **SRP (Single Responsibility Principle)** so that code is easy to explain and scale in interviews.

---

## 🚀 Tech Stack
- **Express.js** – server framework
- **Mongoose** – MongoDB ODM
- **Axios** (used in frontend, not backend)
- **dotenv** – environment variables
- **Nodemon** – auto-reload during development

---

## 📦 Installation

Clone repo and install dependencies:

```bash
npm install
```

Setup your `.env` file:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/postapp
```

---

## ⚙️ Scripts

```bash
# Start server
npm dev     # with nodemon
npm start   # production

# Lint/format (if using Prettier/ESLint)
npm format
npm lint
```

---

## 🗂️ Project Structure

```
src/
  models/
    Post.js          # Mongoose schema for posts
  controllers/
    postController.js # Post logic (CRUD, publish)
  routes/
    postRoutes.js     # API routes
  app.js             # Express app setup
  server.js          # Server start file
```

---

## 📑 API Endpoints

Base URL: `http://localhost:5000/api/posts`

### 🔹 Create Post
```http
POST /api/posts
```
**Body JSON**
```json
{
  "title": "My First Post",
  "content": "<p>Hello world</p>",
  "description": "Short SEO description",
  "excerpt": "Small preview text",
  "keywords": ["blog", "nextjs", "seo"],
  "featuredImage": "https://example.com/img.jpg",
  "gallery": [],
  "seoScore": 75,
  "isDraft": true
}
```
**Response**
```json
{
  "_id": "64d9c8e2...",
  "title": "My First Post",
  "isDraft": true
}
```

---

### 🔹 Get All Posts
```http
GET /api/posts
```

Response:
```json
[
  {
    "_id": "64d9c8e2...",
    "title": "My First Post",
    "excerpt": "Small preview text",
    "seoScore": 75,
    "isDraft": true
  }
]
```

---

### 🔹 Get Single Post by ID
```http
GET /api/posts/:id
```

Response:
```json
{
  "_id": "64d9c8e2...",
  "title": "My First Post",
  "content": "<p>Hello world</p>",
  "description": "Short SEO description",
  "excerpt": "Small preview text",
  "keywords": ["blog", "nextjs"],
  "featuredImage": null,
  "gallery": [],
  "seoScore": 75,
  "isDraft": true
}
```

---

### 🔹 Update Post
```http
PUT /api/posts/:id
```

**Body JSON (partial update allowed)**
```json
{
  "title": "Updated Title",
  "isDraft": false
}
```

---

### 🔹 Publish Post
```http
PUT /api/posts/:id/publish
```

**Effect**: sets `isDraft: false`.

Response:
```json
{
  "message": "Post published",
  "post": { "_id": "64d9c8e2...", "title": "Updated Title", "isDraft": false }
}
```

---

### 🔹 Delete Post
```http
DELETE /api/posts/:id
```

Response:
```json
{
  "message": "Deleted"
}
```

---

## 📝 Interview Explanation

- **Models** keep DB schema isolated (SRP).  
- **Controllers** contain business logic (CRUD, publish).  
- **Routes** handle HTTP layer.  
- This separation makes it easy to explain and extend in interviews.
