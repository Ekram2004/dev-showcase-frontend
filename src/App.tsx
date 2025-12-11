// src/App.tsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Dashboard from "@/pages/Dashboard";
import Developers from "@/pages/Developers";
import DeveloperProfile from "@/pages/DeveloperProfile";
import ProfileSettings from "@/pages/dashboard/ProfileSettings"; // Import new dashboard sub-page
import ProjectManagement from "@/pages/dashboard/ProjectManagement"; // Import new dashboard sub-page
import ProtectedRoute from "@/components/ProtectedRoute";
import Unauthorized from "@/pages/Unauthorized";
import SkillsManagement from "@/pages/dashboard/SkillsManagement";
import PostManagement from "@/pages/dashboard/PostManagement";
import BlogPage from "@/pages/BlogPage";
import SinglePostPage from "@/pages/SinglePostPage";
import InquiryManagement from "@/pages/dashboard/InquiryManagement"; 

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-900">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          {/* Public developer routes */}
          <Route path="/developers" element={<Developers />} />
          <Route path="/developers/:username" element={<DeveloperProfile />} />
          {/* Protected Routes for Dashboard and its sub-pages */}
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<SinglePostPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/profile"
            element={
              <ProtectedRoute>
                <ProfileSettings />
              </ProtectedRoute>
            }
          />{" "}
          {/* New */}
          <Route
            path="/dashboard/projects"
            element={
              <ProtectedRoute>
                <ProjectManagement />
              </ProtectedRoute>
            }
          />{" "}
          <Route
            path="/dashboard/skills" // This route is correctly defined
            element={
              <ProtectedRoute>
                <SkillsManagement />{" "}
                {/* This will render your SkillsManagement component */}
              </ProtectedRoute>
            }
          />
          <Route // <--- THIS IS THE ROUTE FOR POST MANAGEMENT
            path="/dashboard/blog"
            element={
              <ProtectedRoute>
                <PostManagement />
              </ProtectedRoute>
            }
          />
          {/* New */}
          {/* Add more dashboard sub-pages here as they are created */}
          <Route
            path="/dashboard/inquiries" // <--- ADD THIS NEW ROUTE
            element={
              <ProtectedRoute>
                <InquiryManagement />
              </ProtectedRoute>
            }
          />
          {/* Catch-all route for 404 */}
          <Route
            path="*"
            element={
              <h1 className="text-white text-center text-3xl p-8">
                404 - Page Not Found
              </h1>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
