// src/pages/Developers.tsx
import React from "react";
import { useQuery } from "@apollo/client/react";
import { GET_ALL_DEVELOPERS } from "@/graphql/queries";
import { Link } from "react-router-dom";

interface User {
  id: string;
  username: string;
  email: string; // Might not show publicly, but good for internal
  bio?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  profilePictureUrl?: string;
}

const Developers: React.FC = () => {
  const { loading, error, data } = useQuery<{ users: User[] }>(
    GET_ALL_DEVELOPERS
  );

  if (loading)
    return <p className="text-white text-center p-8">Loading developers...</p>;
  if (error)
    return (
      <p className="text-red-500 text-center p-8">Error: {error.message}</p>
    );

  const developers = data?.users || [];

  return (
    <div className="container mx-auto p-8 bg-gray-900 text-white min-h-[calc(100vh-140px)]">
      <h1 className="text-4xl font-bold text-teal-400 mb-8 text-center">
        Meet the Developers
      </h1>

      {developers.length === 0 ? (
        <p className="text-center text-gray-400 text-lg">
          No developers registered yet. Be the first!
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {developers.map((dev) => (
            <div
              key={dev.id}
              className="bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300 transform hover:-translate-y-1"
            >
              {dev.profilePictureUrl && (
                <img
                  src={dev.profilePictureUrl}
                  alt={`${dev.username}'s profile`}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-2 border-teal-500"
                />
              )}
              <h2 className="text-2xl font-semibold text-teal-300 text-center mb-2">
                {dev.username}
              </h2>
              <p className="text-gray-400 text-center text-sm mb-4 line-clamp-2">
                {dev.bio || "No bio provided."}
              </p>
              <Link
                to={`/developers/${dev.username}`}
                className="block w-full text-center bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded transition duration-300"
              >
                View Profile
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Developers;
