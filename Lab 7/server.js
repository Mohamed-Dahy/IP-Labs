const express = require("express");
const app = express();
app.use(express.json());

const posts = []

app.post("/posts", (req, res) => {
    // receive a JSON payload like {"title": "...", "content": "..."}
    const post = {
        title: req.body["title"],
        content: req.body["content"]
    }
    console.log(`Adding this new post ${JSON.stringify(post)}`)
    posts.push(post)
    console.log(`Posts: ${JSON.stringify(posts)}`)
    res.status(201)
    res.end()
})

app.get("/posts", (req, res) => {
    res.json(posts)
    console.log(`Returning posts: ${JSON.stringify(posts)}`)
})

app.put("/posts/:index", (req, res) => {
    const index = parseInt(req.params["index"])
    if (index < 0 || index >= posts.length) {
        res.status(404)
        res.end()
        return
    }
    const post = {
        title: req.body["title"],
        content: req.body["content"]
    }
    console.log(`Updating post at index ${index} with ${JSON.stringify(post)}`)
    posts[index] = post
    console.log(`Posts: ${JSON.stringify(posts)}`)
    res.status(200)
    res.end()
}

)

app.delete("/posts/:index", (req, res) => {
    const index = parseInt(req.params["index"])
    if (index < 0 || index >= posts.length) {
        res.status(404)
        res.end()
        return
    }
    console.log(`Deleting post at index ${index}`)
    posts.splice(index, 1)
    console.log(`Posts: ${JSON.stringify(posts)}`)
    res.status(200)
    res.end()
}
)



app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});