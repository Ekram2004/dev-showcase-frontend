import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import { GET_SINGLE_POST_BY_ID } from "@/graphql/queries/publicPosts";

const SinglePostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const { data, loading, error } = useQuery(GET_SINGLE_POST_BY_ID, {
    variables: { id: slug },
    skip: !slug,
  });

  if (!slug) return <p>Invalid URL. No post ID found.</p>;
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const post = data?.blogPost;
  if (!post) return <p>Post not found.</p>;

  return (
    <div className="max-w-3xl mx-auto p-4 text-white">
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
      <p className="text-sm text-gray-400 mb-4">
        By {post.user.username} on{" "}
        {new Date(post.createdAt).toLocaleDateString()}
      </p>

      <div
        className="prose prose-invert"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </div>
  );
};

export default SinglePostPage;
