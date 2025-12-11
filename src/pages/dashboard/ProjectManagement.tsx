    // src/pages/dashboard/ProjectManagement.tsx
    import React, { useState, useEffect } from 'react';
    import { useAuth } from '@/context/AuthContext';
    import { useQuery, useMutation } from '@apollo/client/react';
    import { GET_DEVELOPER_PROFILE } from '@/graphql/queries'; // Reusing profile query
    import { CREATE_PROJECT, UPDATE_PROJECT, DELETE_PROJECT } from '@/graphql/mutations';

    interface Project {
      id: string;
      name: string;
      description?: string;
      techStack?: string;
      projectUrl?: string;
      githubRepoUrl?: string;
      imageUrl?: string;
    }

    interface DeveloperProfileData {
      userProfile: {
        id: string;
        username: string;
        projects: Project[];
      };
    }

    const ProjectManagement: React.FC = () => {
      const { user } = useAuth();
      const [editProject, setEditProject] = useState<Project | null>(null);
      const [showForm, setShowForm] = useState(false);

      // Form state for new/edit project
      const [name, setName] = useState("");
      const [description, setDescription] = useState("");
      const [techStack, setTechStack] = useState("");
      const [projectUrl, setProjectUrl] = useState("");
      const [githubRepoUrl, setGithubRepoUrl] = useState("");
      const [imageUrl, setImageUrl] = useState("");

      const { loading, error, data, refetch } = useQuery<DeveloperProfileData>(
        GET_DEVELOPER_PROFILE,
        {
          variables: { username: user?.username }, // Fetch current user's projects
          skip: !user?.username,
        }
      );

      const [createProject] = useMutation(CREATE_PROJECT, {
        onCompleted: () => {
          refetch(); // Refetch projects after creation
          setShowForm(false);
          resetForm();
        },
        onError: (err) => console.error("Create project error:", err.message),
      });

      const [updateProject] = useMutation(UPDATE_PROJECT, {
        onCompleted: () => {
          refetch(); // Refetch projects after update
          setEditProject(null);
          setShowForm(false);
          resetForm();
        },
        onError: (err) => console.error("Update project error:", err.message),
      });

      const [deleteProject] = useMutation(DELETE_PROJECT, {
        onCompleted: () => refetch(), // Refetch projects after deletion
        onError: (err) => console.error("Delete project error:", err.message),
      });

      useEffect(() => {
        if (editProject) {
          setName(editProject.name);
          setDescription(editProject.description || "");
          setTechStack(editProject.techStack || "");
          setProjectUrl(editProject.projectUrl || "");
          setGithubRepoUrl(editProject.githubRepoUrl || "");
          setImageUrl(editProject.imageUrl || "");
          setShowForm(true);
        } else {
          resetForm();
        }
      }, [editProject]);

      const resetForm = () => {
        setName("");
        setDescription("");
        setTechStack("");
        setProjectUrl("");
        setGithubRepoUrl("");
        setImageUrl("");
      };

      const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const projectInput = {
          name,
          description: description || null,
          techStack: techStack || null,
          projectUrl: projectUrl || null,
          githubRepoUrl: githubRepoUrl || null,
          imageUrl: imageUrl || null,
        };

        try {
          if (editProject) {
            await updateProject({
              variables: { id: editProject.id, ...projectInput },
            });
          } else {
            await createProject({ variables: { ...projectInput } });
          }
        } catch (err) {
          // Error handling is done in mutation options, but also catch here
          console.error("GraphQL operation failed:", err);
        }
      };

      const handleDelete = async (projectId: string) => {
        if (window.confirm("Are you sure you want to delete this project?")) {
          try {
            await deleteProject({ variables: { id: projectId } });
          } catch (err) {
            console.error("Delete project error:", err);
          }
        }
      };

      if (!user)
        return (
          <p className="text-red-500 text-center p-8">
            Please log in to manage projects.
          </p>
        );
      if (loading)
        return (
          <p className="text-white text-center p-8">Loading your projects...</p>
        );
      if (error)
        return (
          <p className="text-red-500 text-center p-8">
            Error loading projects: {error.message}
          </p>
        );

      const projects = data?.userProfile?.projects || [];

      return (
        <div className="container mx-auto p-8 bg-gray-900 text-white min-h-[calc(100vh-140px)]">
          <h1 className="text-4xl font-bold text-teal-400 mb-6">
            Manage Your Projects
          </h1>

          <button
            onClick={() => {
              setShowForm(!showForm);
              setEditProject(null);
            }}
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded mb-6 transition duration-300"
          >
            {showForm ? "Hide Form" : "Add New Project"}
          </button>

          {showForm && (
            <div className="bg-gray-800 p-8 rounded-lg shadow-xl mb-8">
              <h2 className="text-2xl font-semibold text-teal-300 mb-6">
                {editProject ? "Edit Project" : "Add New Project"}
              </h2>
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-gray-300 text-sm font-bold mb-2"
                  >
                    Project Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-white leading-tight focus:outline-none focus:shadow-outline bg-gray-700 border-gray-600
                    "
                  />
                </div>
                <div>
                  <label
                    htmlFor="description"
                    className="block text-gray-300 text-sm font-bold mb-2"
                  >
                    Description
                  </label>
                  <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-white leading-tight focus:outline-none focus:shadow-outline bg-gray-700 border-gray-600"
                  ></textarea>
                </div>
                <div>
                  <label
                    htmlFor="techStack"
                    className="block text-gray-300 text-sm font-bold mb-2"
                  >
                    Tech Stack
                  </label>
                  <input
                    type="text"
                    id="techStack"
                    value={techStack}
                    onChange={(e) => setTechStack(e.target.value)}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-white leading-tight focus:outline-none focus:shadow-outline bg-gray-700 border-gray-600"
                  />
                </div>
                <div>
                  <label
                    htmlFor="projectUrl"
                    className="block text-gray-300 text-sm font-bold mb-2"
                  >
                    Live Project URL
                  </label>
                  <input
                    type="url"
                    id="projectUrl"
                    value={projectUrl}
                    onChange={(e) => setProjectUrl(e.target.value)}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-white leading-tight focus:outline-none focus:shadow-outline bg-gray-700 border-gray-600
                    "
                  />
                </div>
                <div>
                  <label
                    htmlFor="githubRepoUrl"
                    className="block text-gray-300 text-sm font-bold mb-2"
                  >
                    GitHub Repo URL
                  </label>
                  <input
                    type="url"
                    id="githubRepoUrl"
                    value={githubRepoUrl}
                    onChange={(e) => setGithubRepoUrl(e.target.value)}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-white leading-tight focus:outline-none focus:shadow-outline bg-gray-700 border-gray-600"
                  />
                </div>
                <div>
                  <label
                    htmlFor="imageUrl"
                    className="block text-gray-300 text-sm font-bold mb-2"
                  >
                    Image URL
                  </label>
                  <input
                    type="url"
                    id="imageUrl"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-white leading-tight focus:outline-none focus:shadow-outline bg-gray-700 border-gray-600"
                  />
                  {imageUrl && (
                    <img
                      src={imageUrl}
                      alt="Project Preview"
                      className="mt-2 w-24 h-24 object-cover rounded"
                    />
                  )}
                </div>
                <button
                  type="submit"
                  className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded transition duration-300"
                >
                  {editProject ? "Update Project" : "Create Project"}
                </button>
                {editProject && (
                  <button
                    type="button"
                    onClick={() => setEditProject(null)}
                    className="ml-4 bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded transition duration-300"
                  >
                    Cancel Edit
                  </button>
                )}
              </form>
            </div>
          )}

          {projects.length === 0 ? (
            <p className="text-center text-gray-400 text-lg mt-8">
              You haven't added any projects yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300 flex flex-col"
                >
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
                    <p className="text-gray-500 text-xs mb-3">
                      Tech: {project.techStack}
                    </p>
                  )}
                  <div className="flex-grow"></div>{" "}
                  {/* Pushes buttons to bottom */}
                  <div className="flex justify-end space-x-3 mt-4">
                    <button
                      onClick={() => setEditProject(project)}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded text-sm transiti

ChatGPT | Midjourney, [12/1/2025 12:10 AM]
on duration-300"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(project.id)}
                      className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded text-sm transition duration-300"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    };

    export default ProjectManagement;
