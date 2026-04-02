const router = require("express").Router();
const Post = require("../models/post");
const auth = require("../middleware/auth");

/**
 * @desc    Create a new post
 * @route   POST /api/posts
 * @access  Private
 */
router.post("/", auth, async (req, res) => {
  const post = new Post(req.body);
  await post.save();
  res.json(post);
});


/**
 * @desc    Fetch all posts ordered by newest
 * @route   GET /api/posts
 * @access  Public
 */
router.get("/", async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});


/**
 * @desc    Toggle a like on a targeted post
 * @route   POST /api/posts/like/:id
 * @access  Private
 */
router.post("/like/:id", auth, async (req, res) => {
  try {
    const { username } = req.body;
    const post = await Post.findById(req.params.id);

    if (post.likes.includes(username)) {
      post.likes = post.likes.filter(id => id !== username);
    } else {
      post.likes.push(username);
    }

    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

/**
 * @desc    Submit a new comment to a post
 * @route   POST /api/posts/comment/:id
 * @access  Private
 */
router.post("/comment/:id", auth, async (req, res) => {
  try {
    const { username, text } = req.body;
    const post = await Post.findById(req.params.id);
    
    post.comments.push({ username, text });
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

module.exports = router;