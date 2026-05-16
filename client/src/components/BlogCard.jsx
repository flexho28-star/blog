import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const BlogCard = ({ post, onDelete, onLike }) => {
  const { user } = useAuth();
  const isAuthor = user?.id === post.author._id;
  const isLiked = post.likes?.includes(user?.id);

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
      <div className="p-6">
        <Link to={`/blog/${post._id}`} className="hover:text-blue-600 transition">
          <h2 className="text-2xl font-bold mb-2 text-gray-800">{post.title}</h2>
        </Link>
        
        <p className="text-gray-600 mb-4 line-clamp-2">{post.content}</p>
        
        <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
          <span>By <strong>{post.author.username}</strong></span>
          <span>{new Date(post.createdAt).toLocaleDateString()}</span>
        </div>

        <div className="flex justify-between items-center flex-wrap gap-2">
          <div className="flex gap-4 text-sm">
            <button
              onClick={() => onLike(post._id)}
              className={`transition ${isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'}`}
            >
              ❤️ {post.likes?.length || 0} Likes
            </button>
            <span className="text-gray-500">💬 {post.comments?.length || 0} Comments</span>
          </div>

          <div className="flex gap-2">
            <Link to={`/blog/${post._id}`} className="text-blue-500 hover:text-blue-700 font-semibold">
              Read More
            </Link>
            {isAuthor && (
              <>
                <Link to={`/edit/${post._id}`} className="text-green-500 hover:text-green-700">
                  Edit
                </Link>
                <button
                  onClick={() => onDelete(post._id)}
                  className="text-red-500 hover:text-red-700"
                >
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
