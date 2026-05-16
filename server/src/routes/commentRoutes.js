const express = require('express');
const {
  addComment,
  getCommentsByPost,
  deleteComment,
} = require('../controllers/commentController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Public routes
router.get('/:postId', getCommentsByPost);

// Protected routes
router.post('/', protect, addComment);
router.delete('/:id', protect, deleteComment);

module.exports = router;
