const express = require("express");
const db = require("../db");

const router = express.Router();

// Create Post
router.post("/", (req, res) => {
  const { title, content, user_id } = req.body;

  const sql =
    "INSERT INTO posts(title,content,user_id) VALUES(?,?,?)";

  db.query(sql, [title, content, user_id], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Post Created Successfully"
    });
  });
});

// Get All Posts
router.get("/", (req, res) => {
  db.query("SELECT * FROM posts", (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
});

// Update Post
router.put("/:id", (req, res) => {
  const { title, content } = req.body;

  db.query(
    "UPDATE posts SET title=?, content=? WHERE id=?",
    [title, content, req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Post Updated Successfully"
      });
    }
  );
});

// Delete Post
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM posts WHERE id=?",
    [req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Post Deleted Successfully"
      });
    }
  );
});

module.exports = router;