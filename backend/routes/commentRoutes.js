const express = require("express");
const db = require("../db");

const router = express.Router();

// Add Comment
router.post("/", (req, res) => {
  const { comment, user_id, post_id } = req.body;

  const sql =
    "INSERT INTO comments(comment,user_id,post_id) VALUES(?,?,?)";

  db.query(sql, [comment, user_id, post_id], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Comment Added Successfully"
    });
  });
});

// Get Comments By Post
router.get("/:postId", (req, res) => {
  db.query(
    "SELECT * FROM comments WHERE post_id=?",
    [req.params.postId],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
});

module.exports = router;