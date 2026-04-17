const express = require("express");
const app = express();
app.use(express.json());

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

const posts = [];
const comments = {};
let nextPostId = 1;

// GET /posts - return all posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// POST /posts - create a new post
app.post("/posts", (req, res) => {
  const post = {
    id: nextPostId++,
    name: req.body["name"],
    content: req.body["content"],
  };
  posts.push(post);
  comments[post.id] = [];
  res.status(201).json(post);
});

// GET /posts/:id - return a single post
app.get("/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id === parseInt(req.params.id));
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
});

// GET /posts/:id/comments - return comments for a post
app.get("/posts/:id/comments", (req, res) => {
  const postId = parseInt(req.params.id);
  const post = posts.find((p) => p.id === postId);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(comments[postId] || []);
});

// POST /posts/:id/comments - add a comment to a post
app.post("/posts/:id/comments", (req, res) => {
  const postId = parseInt(req.params.id);
  const post = posts.find((p) => p.id === postId);
  if (!post) return res.status(404).json({ error: "Post not found" });
  const comment = { id: Date.now(), comment: req.body["comment"] };
  comments[postId].push(comment);
  res.status(201).json(comment);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
