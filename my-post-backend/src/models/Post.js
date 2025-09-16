const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, default: "" }, // HTML from rich editor
    description: { type: String, default: "" },
    excerpt: { type: String, default: "" },
    keywords: { type: [String], default: [] },
    featuredImage: { type: String, default: null }, // url path to /uploads/...
    gallery: { type: [String], default: [] }, // array of image urls
    seoScore: { type: Number, default: 0 },
    isDraft: { type: Boolean, default: true },
    publishedAt: { type: Date, default: null },
    // Optionally add author/user reference later
  },
  { timestamps: true }
);

module.exports = mongoose.model("Post", PostSchema);
