import React, { useState, useEffect } from 'react';
import { postsAPI } from '../api/apiClient';
import { BlogCard } from '../components/BlogCard';
import { useAuth } from '../context/AuthContext';

export const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    loadPosts();
  }, [page, search]);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const response = await postsAPI.getAll(page, 10, search);
      setPosts(response.data.data);
      setTotalPages(response.data.pages);
      setError(null);
    } catch (err) {
      setError('Failed to load posts');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    setSearch(searchInput);
  };

  const handleDelete = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;

    try {
      await postsAPI.delete(postId);
      setPosts(posts.filter((p) => p._id !== postId));
    } catch (err) {
      alert('Failed to delete post');
    }
  };

  const handleLike = async (postId) => {
    if (!user) {
      alert('Please log in to like posts');
      return;
    }

    try {
      const response = await postsAPI.toggleLike(postId);
      const updatedPosts = posts.map((p) =>
        p._id === postId ? response.data.data : p
      );
      setPosts(updatedPosts);
    } catch (err) {
      console.error('Failed to toggle like', err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to Blog Platform</h1>
          <p className="text-xl text-blue-100">Discover amazing stories and engage with the community</p>
        </div>
      </div>

      {/* Search Section */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <form onSubmit={handleSearch} className="mb-8">
          <div className="flex gap-2">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="🔍 Search blogs by title or content..."
              className="flex-1 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
            >
              Search
            </button>
          </div>
        </form>

        {/* Loading */}
        {loading && (
          <div className="text-center py-12">
            <div className="text-xl text-gray-600">Loading posts...</div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Posts Grid */}
        {!loading && posts.length > 0 ? (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {posts.map((post) => (
                <BlogCard
                  key={post._id}
                  post={post}
                  onDelete={handleDelete}
                  onLike={handleLike}
                />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center gap-4 items-center">
              <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
              >
                Previous
              </button>
              <span className="text-gray-600">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage(Math.min(totalPages, page + 1))}
                disabled={page === totalPages}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </>
        ) : (
          !loading && (
            <div className="text-center py-12 bg-white rounded-lg">
              <p className="text-xl text-gray-600">No posts found. Start by creating one!</p>
            </div>
          )
        )}
      </div>
    </div>
  );
};
