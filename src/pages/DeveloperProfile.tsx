// src/pages/DeveloperProfile.tsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import { GET_DEVELOPER_PROFILE } from "@/graphql/queries";
import { useAuth } from "@/context/AuthContext";

import ContactDeveloperForm from "@/components/ContactDeveloperForm";
import LoadingSpinner from "@/components/LoadingSpinner";
import EmptyState from "@/components/EmptyState";

// ---------- Types ----------
interface Skill {
  id: string;
  name: string;
}

interface UserSkill {
  skill: Skill;
  proficiencyLevel: "beginner" | "intermediate" | "expert";
}

interface Project {
  id: string;
  name: string;
  description?: string;
  techStack?: string;
  projectUrl?: string;
  githubRepoUrl?: string;
  imageUrl?: string;
}

interface BlogPost {
  id: string;
  title: string;
  content: string;
  isPublished: boolean;
  createdAt: string;
}

interface DeveloperProfileData {
  userProfile: {
    id: string;
    username: string;
    email: string;
    bio?: string;
    githubUrl?: string;
    linkedinUrl?: string;
    portfolioUrl?: string;
    profilePictureUrl?: string;
    createdAt: string;
    updatedAt: string;
    projects: Project[];
    skills: UserSkill[];
    blogPosts: BlogPost[];
  };
}

// ---------- Component ----------
const DeveloperProfile: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const { user } = useAuth();

  const { loading, error, data } = useQuery<DeveloperProfileData>(
    GET_DEVELOPER_PROFILE,
    {
      variables: { username },
      skip: !username,
    }
  );

  // ---------- Loading ----------
  if (loading) {
    return (
      <div className="container mx-auto p-4 text-white min-h-screen flex items-center justify-center">
        <LoadingSpinner message="Loading developer profile..." />
      </div>
    );
  }

  // ---------- GraphQL error ----------
  if (error) {
    return (
      <div className="container mx-auto p-4 text-red-500 min-h-screen flex items-center justify-center">
        <EmptyState
          title="Error"
          message={`Failed to load profile: ${error.message}`}
          icon={<i className="fas fa-exclamation-circle"></i>}
        />
      </div>
    );
  }

  const developer = data?.userProfile;

  // ---------- Developer not found ----------
  if (!developer) {
    return (
      <div className="container mx-auto p-4 text-white min-h-screen flex items-center justify-center">
        <EmptyState
          title="Developer Not Found"
          message="The developer you are looking for does not exist."
          actionText="Browse other developers"
          actionLink="/developers"
          icon={<i className="fas fa-user-slash"></i>}
        />
      </div>
    );
  }

  const isOwnProfile = user?.username === developer.username;

  // ---------- Main Layout ----------
  return (
    <div className="container mx-auto p-8 bg-gray-900 text-white min-h-[calc(100vh-140px)]">
      {/* Profile Header */}
      <div className="bg-gray-800 p-8 rounded-lg shadow-xl mb-8">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
          {developer.profilePictureUrl && (
            <img
              src={developer.profilePictureUrl}
              alt={`${developer.username}'s profile`}
              className="w-32 h-32 rounded-full object-cover border-4 border-teal-500"
            />
          )}

          <div className="flex-grow text-center md:text-left">
            <h1 className="text-5xl font-extrabold text-teal-400 mb-2">
              {developer.username}
            </h1>

            <p className="text-gray-300 text-lg mb-4">
              {developer.bio || "A passionate developer."}
            </p>

            {/* Social Links */}
            <div className="flex justify-center md:justify-start space-x-4">
              {developer.githubUrl && (
                <a
                  href={developer.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-teal-400"
                >
                  <i className="fab fa-github text-2xl"></i>
                </a>
              )}

              {developer.linkedinUrl && (
                <a
                  href={developer.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-teal-400"
                >
                  <i className="fab fa-linkedin text-2xl"></i>
                </a>
              )}

              {developer.portfolioUrl && (
                <a
                  href={developer.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-teal-400"
                >
                  <i className="fas fa-globe text-2xl"></i>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Skills Section ---------- */}
      <Section title="Skills">
        {developer.skills.length === 0 ? (
          <p className="text-gray-400">No skills listed yet.</p>
        ) : (
          <div className="flex flex-wrap gap-4">
            {developer.skills.map((userSkill) => (
              <span
                key={userSkill.skill.id}
                className="bg-gray-700 text-white px-4 py-2 rounded-full text-sm font-medium"
              >
                {userSkill.skill.name} ({userSkill.proficiencyLevel})
              </span>
            ))}
          </div>
        )}
      </Section>

      {/* ---------- Projects Section ---------- */}
      <Section title="Portfolio Projects">
        {developer.projects.length === 0 ? (
          <p className="text-gray-400">No projects added yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {developer.projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </Section>

      {/* ---------- Blog Posts Section ---------- */}
      <Section title="Blog Posts">
        {(developer.blogPosts ?? []).filter((post) => post.isPublished)
          .length === 0 ? (
          <p className="text-gray-400">No blog posts published yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {developer.blogPosts
              .filter((p) => p.isPublished)
              .map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
          </div>
        )}
      </Section>

      {/* ---------- Contact Form ---------- */}
      <div className="bg-gray-800 p-8 rounded-lg shadow-xl mb-8">
        <ContactDeveloperForm
          receiverId={developer.id}
          receiverUsername={developer.username}
        />
      </div>
    </div>
  );
};

// ---------- Reusable Components ----------
const Section: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => (
  <div className="bg-gray-800 p-8 rounded-lg shadow-xl mb-8">
    <h2 className="text-3xl font-bold text-teal-300 mb-6">{title}</h2>
    {children}
  </div>
);

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
  <div className="bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-lg transition">
    {project.imageUrl && (
      <img
        src={project.imageUrl}
        alt={project.name}
        className="w-full h-40 object-cover rounded-md mb-4"
      />
    )}

    <h3 className="text-2xl font-semibold text-teal-300 mb-2">
      {project.name}
    </h3>

    <p className="text-gray-400 text-sm mb-3 line-clamp-3">
      {project.description || "No description."}
    </p>

    {project.techStack && (
      <p className="text-gray-500 text-xs">Tech: {project.techStack}</p>
    )}

    <div className="flex space-x-3 mt-4">
      {project.projectUrl && (
        <a
          href={project.projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-teal-400 hover:text-teal-300"
        >
          <i className="fas fa-link"></i> Live
        </a>
      )}

      {project.githubRepoUrl && (
        <a
          href={project.githubRepoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-teal-400 hover:text-teal-300"
        >
          <i className="fab fa-github"></i> GitHub
        </a>
      )}
    </div>
  </div>
);

const BlogCard: React.FC<{ post: BlogPost }> = ({ post }) => (
  <div className="bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-lg transition">
    <h3 className="text-2xl font-semibold text-teal-300 mb-2">{post.title}</h3>

    <p className="text-gray-400 text-sm mb-3 line-clamp-3">{post.content}</p>

    <p className="text-gray-500 text-xs mt-3">
      Published: {new Date(post.createdAt).toLocaleDateString()}
    </p>
  </div>
);

export default DeveloperProfile;
