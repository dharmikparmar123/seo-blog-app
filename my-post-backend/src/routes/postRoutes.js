const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

const {
  getPosts,
  getPost,
  createPost,
  updatePost,
  publishPost,
  uploadImage,
  deletePost,
} = require("../controllers/postController");

// CRUD
router.get("/", getPosts);
router.get("/:id", getPost);
router.post("/", createPost);
router.put("/:id", updatePost);
router.delete("/:id", deletePost);

// publish
router.put("/:id/publish", publishPost);

router.post("/upload", upload.single("image"), uploadImage);

module.exports = router;
