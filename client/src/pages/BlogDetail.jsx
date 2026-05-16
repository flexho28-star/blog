import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { postsAPI, commentsAPI } from '../api/apiClient';
import { CommentSection } from '../components/CommentSection';
import { useAuth } from '../context/AuthContext';

export const BlogDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    loadPost();
  }, [id]);

  const loadPost = async () => {
    try {
      const response = await postsAPI.getById(id);
      setPost(response.data.data);
      setComments(response.data.data.comments || []);
      setError(null);
    } catch (err) {
      setError('Failed to load post');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddComment = async (postId, text) => {
    try {
      const response = await commentsAPI.add({ text, postId });
      setComments([response.data.data, ...comments]);
      return true;
    } catch (err) {
      alert('Failed to add comment');
      console.error(err);
      return false;
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Delete this comment?')) return;

    try {
      await commentsAPI.delete(commentId);
      setComments(comments.filter((c) => c._id !== commentId));
    } catch (err) {
      alert('Failed to delete comment');
    }
  };

  const isAuthor = user?.id === post?.author._id;

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-xl text-gray-600">Loading post...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">{error}</h2>
          <Link to="/" className="text-blue-600 hover:underline">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Post not found</h2>
          <Link to="/" className="text-blue-600 hover:underline">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4">
        {/* Back Button */}
        <Link to="/" className="text-blue-600 hover:text-blue-800 font-semibold mb-6 inline-block">
          ← Back to Posts
        </Link>

        {/* Post Container */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          {/* Header */}
          <div className="mb-6 flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-2">{post.title}</h1>
              <div className="text-gray-600 space-y-1">
                <p>
                  <strong>By {post.author.username}</strong>
                </p>
                <p>{new Date(post.createdAt).toLocaleString()}</p>
                {post.updatedAt !== post.createdAt && (
                  <p className="text-sm text-gray-500">
                    (Updated: {new Date(post.updatedAt).toLocaleString()})
                  </p>
                )}
              </div>
            </div>

            {/* Edit/Delete Buttons */}
            {isAuthor && (
              <div className="flex gap-2">
                <Link
                  to={`/edit/${post._id}`}
                  className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
                >
                  Edit
                </Link>
              </div>
            )}
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 py-6"></div>

          {/* Content */}
          <div className="prose max-w-none mb-6">
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{post.content}</p>
          </div>

          {/* Likes */}
          <div className="border-t border-gray-200 pt-6">
            <p className="text-gray-600">
              ❤️ <strong>{post.likes?.length || 0}</strong> people liked this post
            </p>
          </div>
        </div>

        {/* Comment Section */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <CommentSection
            comments={comments}
            postId={id}
            onAddComment={handleAddComment}
            onDeleteComment={handleDeleteComment}
          />
        </div>
      </div>
    </div>
  );
};
