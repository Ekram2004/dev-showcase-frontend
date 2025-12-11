// src/pages/dashboard/PostManagement.tsx
import React, { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@apollo/client/react';
import { useAuth } from '@/context/AuthContext'; // Your existing AuthContext path

// Import the GraphQL operations from dedicated files
import { GET_MY_POSTS } from '@/graphql/queries/posts';
import {
  CREATE_BLOG_POST,
  UPDATE_BLOG_POST,
  DELETE_POST,
} from "@/graphql/mutations/posts";

// --- Type Definitions for a Post ---
interface Post {
  id: string;
  title: string;
  slug: string;
  content: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

const PostManagement: React.FC = () => {
  const { user } = useAuth(); // Get logged-in user from AuthContext
  const [showForm, setShowForm] = useState(false); // To toggle add/edit form visibility
  const [editingPost, setEditingPost] = useState<Post | null>(null); // To store post being edited

  // Form state
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [published, setPublished] = useState(false);

  // --- Apollo Client Hooks ---
  const { loading, error, data, refetch } = useQuery(GET_MY_POSTS, {
    variables: { userId: user?.id },
    skip: !user?.id,
    fetchPolicy: "cache-and-network", // Ensure fresh data on component mount
  });

  const [createPost] = useMutation(CREATE_BLOG_POST, {
    refetchQueries: [{ query: GET_MY_POSTS, variables: { userId: user?.id } }],
    onCompleted: () => {
      setShowForm(false); // Hide form after successful creation
      setTitle(""); // Reset form fields
      setContent("");
      setPublished(false);
      alert("Post created successfully!");
    },
    onError: (err) => alert(`Error creating post: ${err.message}`),
  });

  const [updatePost] = useMutation(UPDATE_BLOG_POST, {
    refetchQueries: [{ query: GET_MY_POSTS, variables: { userId: user?.id } }],
    onCompleted: () => {
      setEditingPost(null); // Exit editing mode
      setShowForm(false);
      setTitle("");
      setContent("");
      setPublished(false);
      alert("Post updated successfully!");
    },
    onError: (err) => alert(`Error updating post: ${err.message}`),
  });

  const [deletePost] = useMutation(DELETE_POST, {
    refetchQueries: [{ query: GET_MY_POSTS, variables: { userId: user?.id } }],
    onCompleted: () => alert("Post deleted successfully!"),
    onError: (err) => alert(`Error deleting post: ${err.message}`),
  });
  // Effect to populate form when editingPost changes
  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title);
      setContent(editingPost.content);
      setPublished(editingPost.published);
      setShowForm(true); // Show form when editing
    } else {
      // Clear form when not editing or done editing
      setTitle("");
      setContent("");
      setPublished(false);
    }
  }, [editingPost]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert("Title and Content cannot be empty.");
      return;
    }

    try {
        if (editingPost) {
            await updatePost({
              variables: {
                id: editingPost.id,
                input: {
                  title: title,
                  content: content,
                  isPublished: published, // ✅ use your state variable
                },
              },
            });

        } else {
              await createPost({
                variables: {
                  input: {
                    title: title,
                    content: content,
                    isPublished: published,
                  },
                },
              });
      }
    } catch (err) {
      // Errors handled by onError in useMutation
    }
  };

  const handleDelete = async (postId: string) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    try {
      await deletePost({ variables: { id: postId } });
    } catch (err) {
      // Errors handled by onError in useMutation
    }
  };

  const handleCancelEdit = () => {
    setEditingPost(null);
    setShowForm(false);
  };

  if (!user) {
    return (
      <div className="container mx-auto p-4 text-white">
        <p>Please log in to manage your posts.</p>
      </div>
    );
  }

  if (loading)
    return (
      <div className="container mx-auto p-4 text-white">
        <p>Loading posts...</p>
      </div>
    );

  if (error)
    return (
      <div className="container mx-auto p-4 text-red-500">
        <p>Error loading posts: {error.message}</p>
      </div>
    );

  return (
    <div className="container mx-auto p-4 text-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-white">
        Manage Your Blog Posts
      </h1>

      {/* Add/Edit Post Button */}
      {!showForm && (
        <button
          onClick={() => {
            setShowForm(true);
            setEditingPost(null); // Ensure not in editing mode when clicking "Add New"
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-6 transition duration-200"
        >
          {editingPost ? "Edit Post" : "Create New Post"}
        </button>
      )}

      {/* Post Creation/Editing Form */}
      {showForm && (
        <div className="bg-gray-800 shadow-lg rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-white">
            {editingPost ? "Edit Post" : "Create New Post"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="title"
                className="block text-gray-300 text-sm font-bold mb-2"
              >
                Title
              </label>
              <input
                type="text"
                id="title"
                className="w-full p-2 border border-gray-600 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div>
              <label
                htmlFor="content"
                className="block text-gray-300 text-sm font-bold mb-2"
              >
                Content
              </label>
              {/* For rich text editing, you'd integrate a library like React Quill here */}
              <textarea
                id="content"
                rows={10}
                className="w-full p-2 border border-gray-600 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              ></textarea>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="published"
                className="h-4 w-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
              />
              <label htmlFor="published" className="ml-2 text-gray-300">
                Published (visible to public)
              </label>
            </div>
            <div className="flex gap-4">
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 transition duration-200"
              >
                {editingPost ? "Save Changes" : "Create Post"}
              </button>
              <button
                type="button"
                onClick={handleCancelEdit}
                className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400 transition duration-200"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Posts List */}
      <div className="bg-gray-800 shadow-lg rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-4 text-white">Your Posts</h2>
        {!data.myBlogPosts || data.myBlogPosts.length === 0 ? (
          <p className="text-gray-400">
            You haven't created any blog posts yet. Create one above!
          </p>
        ) : (
          <ul>
            {data.myBlogPosts.map((post: Post) => (
              <li
                key={post.id}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 border-b border-gray-700 last:border-b-0"
              >
                <div>
                  <h3 className="text-xl text-white font-semibold">
                    {post.title}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {post.published ? "Published" : "Draft"} | Slug:{" "}
                    <span className="italic">{post.slug}</span>
                  </p>
                  <p className="text-gray-500 text-xs">
                    Last updated: {new Date(post.updatedAt).toLocaleString()}
                  </p>
                </div>
                <div className="flex space-x-2 mt-3 sm:mt-0">
                  <button
                    onClick={() => setEditingPost(post)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded-md text-sm hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition duration-200"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(post.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded-md text-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition duration-200"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default PostManagement;