import express from "express";
const router = express.Router();

// empty array for store posts
let posts = [];

// Home Page : Show all posts
router.get("/", (req, res) => {
  res.render("index", {posts});
});

// new post form 
router.get("/new", (req, res) => {
  res.render("new");
});

// create post
router.post("/new", (req, res) => {
  const { title, content } = req.body;
  
  posts.push({
    id: Date.now(),
    title,
    content,
    date: new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  });
  res.redirect("/"); //after post it go back to home page 
});

// edit post
router.get("/edit/:id", (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  res.render("edit", { post });
});

// update post
router.post("/edit/:id", (req, res) => {
  const post = posts.find((p) => p.id == req.params.id);
  post.title = req.body.title;
  post.content = req.body.content;
  res.redirect("/");
});

// delete post
router.post("/delete/:id", (req, res) => {
  posts = posts.filter(p => p.id != req.params.id);
  res.redirect("/");
});

export default router;