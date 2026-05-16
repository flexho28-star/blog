import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const PostCard = ({ post, onDelete }) => {
  const { user } = useAuth();
  const isAuthor = user?.id === post.author._id;
  const excerpt = post.content.substring(0, 150) + '...';
  const createdDate = new Date(post.createdAt).toLocaleDateString();

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6 mb-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        <Link to={`/blog/${post._id}`} className="hover:text-blue-600">
          {post.title}
        </Link>
      </h2>

      <p className="text-gray-600 mb-3">{excerpt}</p>

      <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
        <span>By {post.author.username}</span>
        <span>{createdDate}</span>
      </div>

      <div className="flex justify-between items-center">
        <div className="space-x-2">
          <span className="text-gray-600">
            ❤️ {post.likes?.length || 0} Likes
          </span>
          <span className="text-gray-600">
            💬 {post.comments?.length || 0} Comments
          </span>
        </div>

        <div className="space-x-2">
          <Link
            to={`/blog/${post._id}`}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded inline-block"
          >
            Read More
          </Link>

          {isAuthor && (
            <>
              <Link
                to={`/edit/${post._id}`}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded inline-block"
              >
                Edit
              </Link>
              <button
                onClick={() => onDelete(post._id)}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
