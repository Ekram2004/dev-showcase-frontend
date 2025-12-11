// src/pages/Home.tsx
import React from "react";

const Home: React.FC = () => {
  return (
    <div className="min-h-[calc(100vh-140px)] flex flex-col items-center justify-center bg-gray-900 text-white p-8">
      <h1 className="text-5xl font-extrabold mb-4 text-teal-400">
        Welcome to DevShowcase!
      </h1>
      <p className="text-xl text-gray-300 mb-8 max-w-2xl text-center">
        Your platform to discover talented developers, showcase your portfolio,
        skills, and blog posts.
      </p>
      <div className="flex space-x-4">
        <a
          href="/developers"
          className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-6 rounded-lg text-lg transition duration-300"
        >
          Explore Developers
        </a>
        <a
          href="/register"
          className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg text-lg transition duration-300"
        >
          Join DevShowcase
        </a>
      </div>
    </div>
  );
};

export default Home;
