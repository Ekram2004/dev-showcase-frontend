// src/pages/BlogPage.tsx
import React from "react";
import { useQuery } from "@apollo/client/react";
import { Link } from "react-router-dom";
import { GET_ALL_PUBLISHED_POSTS } from "@/graphql/queries/publicPosts"; // Import the new query

interface Post {
  id: string;
  title: string;
  content: string;
  isPublished: boolean;
  createdAt: string;
  user: {
    id: string;
    username: string;
    profilePictureUrl?: string;
  };
}


const BlogPage: React.FC = () => {
  const { loading, error, data } = useQuery(GET_ALL_PUBLISHED_POSTS);

  if (loading)
    return (
      <div className="container mx-auto p-4 text-white">
        <p>Loading blog posts...</p>
      </div>
    );
  if (error)
    return (
      <div className="container mx-auto p-4 text-red-500">
        <p>Error loading blog posts: {error.message}</p>
      </div>
    );

  const posts: Post[] = data?.getAllPosts || [];

  return (
    <div className="container mx-auto p-6 bg-gray-900 text-white min-h-screen">
      <h1 className="text-4xl font-bold mb-8 text-center text-blue-400">
        Developer Blog
      </h1>

      {posts.length === 0 ? (
        <p className="text-center text-gray-400 text-xl mt-10">
          No published blog posts yet. Check back soon!
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Link
              to={`/blog/${post.id}`}
              key={post.id}
              className="block group"
            >
              <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden h-full flex flex-col hover:shadow-xl transform hover:-translate-y-1 transition duration-300 ease-in-out">
                {/* Optional: Add a placeholder image if posts had one */}
                {/* <img src="/path/to/placeholder.jpg" alt={post.title} className="w-full h-48 object-cover"/> */}
                <div className="p-6 flex flex-col flex-grow">
                  <h2 className="text-2xl font-semibold mb-2 group-hover:text-blue-300 transition duration-200">
                    {post.title}
                  </h2>
                  <p className="text-gray-400 text-sm flex-grow mb-4 line-clamp-3">
                    {/* Display a snippet of the content, or a dedicated excerpt if available */}
                    {post.content.substring(0, 150)}...
                  </p>
                  <div className="flex items-center text-gray-500 text-xs mt-auto">
                    {post.user.profilePictureUrl && (
                      <img
                        src={post.user.profilePictureUrl}
                        alt={post.user.username}
                        className="w-6 h-6 rounded-full mr-2 object-cover"
                      />
                    )}
                    <span>
                      By {post.user.username} on{" "}
                      {new Date(post.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default BlogPage;
