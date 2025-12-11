import React from "react";
import { useAuth } from "@/context/AuthContext";
import { Link } from "react-router-dom";

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const menuItems = [
    {
      title: "My Profile",
      desc: "View and update your personal information, bio, and social links.",
      link: "/dashboard/profile",
    },
    {
      title: "My Projects",
      desc: "Showcase your best work and portfolio projects.",
      link: "/dashboard/projects",
    },
    {
      title: "My Blog Posts",
      desc: "Share your knowledge and insights with the developer community.",
      link: "/dashboard/blog",
    },
    {
      title: "My Skills",
      desc: "Highlight your technical proficiencies and expertise.",
      link: "/dashboard/skills",
    },
    {
      title: "My Inquiries",
      desc: "View messages received from other users and manage communications.",
      link: "/dashboard/inquiries",
    },
    {
      
    }
  ];

  return (
    <div className="container mx-auto p-8 bg-gray-900 text-white min-h-[calc(100vh-140px)]">
      <h1 className="text-4xl font-bold text-teal-400 mb-6">
        Welcome to your Dashboard, {user?.username}!
      </h1>

      <p className="text-lg mb-6 text-gray-300 max-w-2xl">
        This is your space to manage your developer profile, projects, skills,
        and blog posts.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {menuItems.map((item, index) => (
          <Link key={index} to={item.link}>
            <div className="bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl hover:bg-gray-700 transition-all cursor-pointer border border-gray-700/50">
              <h2 className="text-2xl font-semibold text-teal-300 mb-3">
                {item.title}
              </h2>
              <p className="text-gray-400 mb-4">{item.desc}</p>
              <span className="text-teal-400 font-medium">Go →</span>
            </div>
          </Link>
        ))}

        {user?.roles.includes("admin") && (
          <Link to="/dashboard/admin">
            <div className="bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all cursor-pointer border border-red-500/60 hover:bg-gray-700">
              <h2 className="text-2xl font-semibold text-red-400 mb-3">
                Admin Panel
              </h2>
              <p className="text-gray-400 mb-4">
                Access tools for managing users and master skills.
              </p>
              <span className="text-red-400 font-medium">Open →</span>
            </div>
          </Link>
        )}
        
      </div>
    </div>
  );
};

export default Dashboard;
