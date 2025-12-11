// src/components/Navbar.tsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useApolloClient, useQuery } from '@apollo/client/react'; // Import useQuery
import { GET_UNREAD_INQUIRIES_COUNT } from '@/graphql/queries/inquiries'; // Import the new query

interface Inquiry {
  // Define a minimal type for the query result
  id: string;
  readStatus: boolean;
}


const Navbar: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const apolloClient = useApolloClient();

  const { data: unreadCountData } = useQuery<{
    myInquiriesReceived: Inquiry[];
  }>(GET_UNREAD_INQUIRIES_COUNT, {
    skip: !isAuthenticated, // Only fetch if a user is logged in
    pollInterval: 30000, // Poll every 30 seconds (adjust as needed)
    fetchPolicy: "cache-and-network", // Always get fresh data and update cache
  });

  const handleLogout = () => {
    logout();
    navigate("/login");
  };
const unreadInquiriesCount =
  isAuthenticated && unreadCountData
    ? unreadCountData.myInquiriesReceived.filter(
        (inquiry) => !inquiry.readStatus
      ).length
    : 0;


  return (
    <nav className="bg-gray-800 p-4 text-white">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-teal-400">
          DevShowcase
        </Link>
        <div className="flex items-center space-x-4">
          <Link to="/developers" className="hover:text-teal-400">
            Developers
          </Link>

          <Link to="/blog" className="hover:text-teal-400">
            Blog
          </Link>
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="hover:text-teal-400">
                Dashboard
                {unreadInquiriesCount > 0 && (
                  <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full animate-pulse">
                    {unreadInquiriesCount}
                  </span>
                )}
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-teal-400">
                Login
              </Link>
              <Link
                to="/register"
                className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
