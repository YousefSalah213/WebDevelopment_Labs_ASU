const express = require("express");
const app = express();

app.use(express.json());

const posts = [];
let id = 1;

// Add a post
app.post("/posts", (req, res) => {
    const post = {
        id: id,
        title: req.body.title,
        content: req.body.content,
        comments: []
    };

    id++;
    posts.push(post);

    res.status(201);
    res.end();
});

// Get all posts
app.get("/posts", (req, res) => {
    res.json(posts);
});

// Get a single post
app.get("/posts/:id", (req, res) => {
    const post = posts.find(p => p.id == req.params.id);

    res.json(post);
});

// Edit a post
app.put("/posts/:id", (req, res) => {
    const post = posts.find(p => p.id == req.params.id);

    post.title = req.body.title;
    post.content = req.body.content;

    res.json(post);
});

// Delete a post
app.delete("/posts/:id", (req, res) => {
    const index = posts.findIndex(p => p.id == req.params.id);

    if (index != -1) {
        posts.splice(index, 1);
    }

    res.end();
});

// Add a comment
app.post("/posts/:id/comments", (req, res) => {
    const post = posts.find(p => p.id == req.params.id);

    post.comments.push(req.body.comment);

    res.status(201);
    res.end();
});

// Get post comments
app.get("/posts/:id/comments", (req, res) => {
    const post = posts.find(p => p.id == req.params.id);

    res.json(post.comments);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});