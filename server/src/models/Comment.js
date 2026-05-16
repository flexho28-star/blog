const mongoose = require('mongoose');

// Comment Schema
const commentSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: [true, 'Please provide comment text'],
      trim: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    post: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Post',
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Comment', commentSchema);
