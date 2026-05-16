import React from 'react';
import { useAuth } from '../context/AuthContext';

export const CommentSection = ({ comments, postId, onAddComment, onDeleteComment }) => {
  const { user } = useAuth();
  const [text, setText] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    if (!user) return;

    setLoading(true);
    const success = await onAddComment(postId, text);
    if (success) {
      setText('');
    }
    setLoading(false);
  };

  return (
    <div className="mt-8 pt-8 border-t">
      <h3 className="text-2xl font-bold mb-6">Comments ({comments?.length || 0})</h3>

      {/* Add Comment Form */}
      {user ? (
        <form onSubmit={handleSubmit} className="mb-8 bg-gray-50 p-4 rounded-lg">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write a comment..."
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            rows="3"
          />
          <button
            type="submit"
            disabled={loading || !text.trim()}
            className="mt-3 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? 'Posting...' : 'Post Comment'}
          </button>
        </form>
      ) : (
        <p className="text-gray-600 mb-8 bg-blue-50 p-4 rounded-lg">
          👤 Please <a href="/login" className="text-blue-600 hover:underline">log in</a> to post a comment.
        </p>
      )}

      {/* Comments List */}
      <div className="space-y-4">
        {comments && comments.length > 0 ? (
          comments.map((comment) => (
            <div key={comment._id} className="bg-white border rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-semibold text-gray-800">{comment.user.username}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(comment.createdAt).toLocaleString()}
                  </p>
                </div>
                {user?.id === comment.user._id && (
                  <button
                    onClick={() => onDeleteComment(comment._id)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Delete
                  </button>
                )}
              </div>
              <p className="text-gray-700">{comment.text}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center py-8">No comments yet. Be the first to comment!</p>
        )}
      </div>
    </div>
  );
};
