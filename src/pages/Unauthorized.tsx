// src/pages/Unauthorized.tsx
import React from "react";
import { Link } from "react-router-dom";

const Unauthorized: React.FC = () => {
  return (
    <div className="min-h-[calc(100vh-140px)] flex flex-col items-center justify-center bg-gray-900 text-white p-8">
      <h1 className="text-5xl font-extrabold mb-4 text-red-500">
        403 - Unauthorized
      </h1>
      <p className="text-xl text-gray-300 mb-8 max-w-2xl text-center">
        You do not have permission to access this page.
      </p>
      <Link
        to="/"
        className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-6 rounded-lg text-lg transition duration-300"
      >
        Go to Home
      </Link>
    </div>
  );
};

export default Unauthorized;
