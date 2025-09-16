const express = require("express");
const cors = require("cors");
const path = require("path");

const postRoutes = require("./routes/postRoutes");
const { errorHandler, notFound } = require("./middleware/errorHandler");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json({ limit: "5mb" })); // allow large content (rich text + base64 if needed)
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images statically
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/posts", postRoutes);

// 404 & error handler
app.use(notFound);
app.use(errorHandler);

module.exports = app;
