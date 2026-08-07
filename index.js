const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/draw", (req, res) => {
    const { comments } = req.body;

    if (!comments || comments.length === 0) {
        return res.json({ error: "No comments provided" });
    }

    const winner = comments[Math.floor(Math.random() * comments.length)];

    res.json({
        winner: winner,
        total: comments.length
    });
});

app.get("/", (req, res) => {
    res.send("WinnerHub server is running!");
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log("Server running on port " + port);
});
