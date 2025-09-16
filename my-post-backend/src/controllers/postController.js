const Post = require("../models/Post");
const path = require("path");

// @desc   Get all posts (with query optional: ?published=true or ?draft=true)
// @route  GET /api/posts
// @access Public
exports.getPosts = async (req, res, next) => {
  try {
    const { published, draft } = req.query;
    const filter = {};
    if (published === "true") filter.isDraft = false;
    if (draft === "true") filter.isDraft = true;

    const posts = await Post.find(filter).sort({ createdAt: -1 }).lean();
    res.json(posts);
  } catch (err) {
    next(err);
  }
};

// @desc   Get single post by id
// @route  GET /api/posts/:id
// @access Public
exports.getPost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).lean();
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json(post);
  } catch (err) {
    next(err);
  }
};

// @desc   Create post
// @route  POST /api/posts
// @access Public (for now)
exports.createPost = async (req, res, next) => {
  try {
    const payload = pickPostFields(req.body);
    // default: keep isDraft true if not provided
    const post = await Post.create(payload);
    res.status(201).json(post);
  } catch (err) {
    next(err);
  }
};

// @desc   Update post
// @route  PUT /api/posts/:id
// @access Public (for now)
exports.updatePost = async (req, res, next) => {
  try {
    const payload = pickPostFields(req.body);
    const post = await Post.findByIdAndUpdate(req.params.id, payload, { new: true });
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json(post);
  } catch (err) {
    next(err);
  }
};

// @desc   Publish post
// @route  PUT /api/posts/:id/publish
// @access Public (for now)
exports.publishPost = async (req, res, next) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { isDraft: false, publishedAt: new Date() },
      { new: true }
    );
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json(post);
  } catch (err) {
    next(err);
  }
};

// @desc   Upload image (featured/gallery)
// @route  POST /api/posts/upload
// @access Public
exports.uploadImage = async (req, res, next) => {
  try {
    // multer places file at req.file
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    // Build URL path accessible by your frontend
    // When served locally, files are available at http://<host>:<port>/uploads/<filename>
    const fileUrl = path.join("/uploads", req.file.filename).replace(/\\\\/g, "/");
    res.json({ url: fileUrl });
  } catch (err) {
    next(err);
  }
};

// helper: pick only allowed fields
function pickPostFields(body) {
  return {
    title: body.title,
    content: body.content,
    description: body.description,
    excerpt: body.excerpt,
    keywords: Array.isArray(body.keywords) ? body.keywords : (typeof body.keywords === "string" && body.keywords ? body.keywords.split(",").map(s => s.trim()) : []),
    featuredImage: body.featuredImage || null,
    gallery: Array.isArray(body.gallery) ? body.gallery : (body.gallery ? JSON.parse(body.gallery) : []),
    seoScore: typeof body.seoScore === "number" ? body.seoScore : (body.seoScore ? Number(body.seoScore) : 0),
    isDraft: typeof body.isDraft === "boolean" ? body.isDraft : (body.isDraft === "false" ? true : (body.isDraft === "true" ? false : body.isDraft)),
  };
}

exports.deletePost = async (req, res, next) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    next(err);
  }
};
