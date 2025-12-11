    // src/pages/dashboard/ProfileSettings.tsx
    import React, { useState, useEffect } from 'react';
    import { useAuth } from '@/context/AuthContext';
    import restClient from '@/api/restClient';
    import axios, { AxiosError } from 'axios';

    interface UserProfile {
      id: string;
      username: string;
      email: string;
      bio?: string;
      githubUrl?: string;
      linkedinUrl?: string;
      portfolioUrl?: string;
      profilePictureUrl?: string;
    }

    const ProfileSettings: React.FC = () => {
      const { user, accessToken, logout } = useAuth(); // We'll need accessToken for fetching current profile if we don't have a direct user object
      const [profile, setProfile] = useState<UserProfile | null>(null);
      const [loading, setLoading] = useState(true);
      const [submitting, setSubmitting] = useState(false);
      const [error, setError] = useState<string | null>(null);
      const [success, setSuccess] = useState<string | null>(null);

      // State for form fields
      const [bio, setBio] = useState("");
      const [githubUrl, setGithubUrl] = useState("");
      const [linkedinUrl, setLinkedinUrl] = useState("");
      const [portfolioUrl, setPortfolioUrl] = useState("");
      const [profilePictureUrl, setProfilePictureUrl] = useState("");

      // Fetch user profile data on component mount
      useEffect(() => {
        const fetchUserProfile = async () => {
          if (!user?.id || !accessToken) {
            setLoading(false);
            setError("Authentication required to fetch profile.");
            return;
          }

          try {
            setError(null);
            setLoading(true);
            const response = await restClient.get(`/users/${user.id}`); // Using the REST API endpoint
            const userData: UserProfile = response.data;
            setProfile(userData);
            // Populate form fields with fetched data
            setBio(userData.bio || "");
            setGithubUrl(userData.githubUrl || "");
            setLinkedinUrl(userData.linkedinUrl || "");
            setPortfolioUrl(userData.portfolioUrl || "");
            setProfilePictureUrl(userData.profilePictureUrl || "");
          } catch (err: any) {
            console.error("Failed to fetch user profile:", err);
            if (axios.isAxiosError(err) && err.response) {
              setError(err.response.data.message || "Failed to load profile.");
            } else {
              setError("An unexpected error occurred.");
            }
          } finally {
            setLoading(false);
          }
        };

        fetchUserProfile();
      }, [user?.id, accessToken]); // Refetch if user ID or token changes

      const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);
        setSubmitting(true);

        if (!user?.id) {
          setError("User not authenticated.");
          setSubmitting(false);
          return;
        }

        try {
          // Send only updated fields. We use PATCH for partial updates.
          const updateData = {
            bio: bio.trim() === "" ? null : bio, // Send null if empty to clear it in DB
            githubUrl: githubUrl.trim() === "" ? null : githubUrl,
            linkedinUrl: linkedinUrl.trim() === "" ? null : linkedinUrl,
            portfolioUrl: portfolioUrl.trim() === "" ? null : portfolioUrl,
            profilePictureUrl:
              profilePictureUrl.trim() === "" ? null : profilePictureUrl,
          };

          await restClient.put(`/users/${user.id}`, updateData); // Using PATCH for RESTful update
          setSuccess("Profile updated successfully!");
          // Optionally, refresh user context or profile state if needed
          // You might need a way to refresh the 'user' object in AuthContext if roles/email change
        } catch (err: any) {
          console.error("Failed to update profile:", err);
          if (axios.isAxiosError(err) && err.response) {
            setError(err.response.data.message || "Failed to update profile.");
            // Specific error for validation errors from backend
            if (err.response.status === 400 && err.response.data.errors) {
              setError(
                err.response.data.errors.map((e: any) => e.msg).join(", ")
              );
            }
          } else {
            setError("An unexpected error occurred during profile update.");
          }
        } finally {
          setSubmitting(false);
        }
      };

      if (loading)
        return (
          <p className="text-white text-center p-8">
            Loading profile settings...
          </p>
        );
      if (error && !profile)
        return <p className="text-red-500 text-center p-8">{error}</p>; // Show error if no profile loaded initially

      return (
        <div className="container mx-auto p-8 bg-gray-900 text-white min-h-[calc(100vh-140px)]">
          <h1 className="text-4xl font-bold text-teal-400 mb-6">
            Profile Settings
          </h1>
          {error && (
            <p className="bg-red-800 text-white p-3 rounded mb-4">{error}</p>
          )}
          {success && (
            <p className="bg-green-600 text-white p-3 rounded mb-4">
              {success}
            </p>
          )}

          <form
            onSubmit={handleSubmit}
            className="bg-gray-800 p-8 rounded-lg shadow-xl space-y-6"
          >
            <div>
              <label
                htmlFor="username"
                className="block text-gray-300 text-sm font-bold mb-2"
              >
                Username
              </label>
              <input
                type="text"
                id="username"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-white leading-tight focus:outline-none focus:shadow-outline bg-gray-700 border-gray-600"
                value={profile?.username || ""}
                readOnly // Username typically cannot be changed via this form
              />
            </div>
            <div>
              <label
                htmlFor="bio"
                className="block text-gray-300 text-sm font-bold mb-2"
              >
                Bio
              </label>
              <textarea
                id="bio"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-white leading-tight focus:outline-none focus:shadow-outline bg-gray-700 border-gray-600"
                placeholder="Tell us about yourself..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={4}
              ></textarea>
            </div>
            <div>
              <label
                htmlFor="githubUrl"
                className="block text-gray-300 text-sm font-bold mb-2"
              >
                GitHub URL
              </label>
              <input
                type="url"
                id="githubUrl"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-white leading-tight focus:outline-none focus:shadow-outline bg-gray-700 border-gray-600"
                placeholder="https://github.com/yourusername"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
              />
            </div>
            <div>
              <label
                htmlFor="linkedinUrl"
                className="block text-gray-300 text-sm font-bold mb-2"
              >
                LinkedIn URL
              </label>
              <input
                type="url"
                id="linkedinUrl"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-white leading-tight focus:outline-none focus:shadow-outline bg-gray-700 border-gray-600"
                placeholder="https://linkedin.com/in/yourprofile"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
              />
            </div>
            <div>
              <label
                htmlFor="portfolioUrl"
                className="block text-gray-300 text-sm font-bold mb-2"
              >
                Portfolio URL
              </label>
              <input
                type="url"
                id="portfolioUrl"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-white leading-tight focus:outline-none focus:shadow-outline bg-gray-700 border-gray-600"
                placeholder="https://yourportfolio.com"
                value={portfolioUrl}
                onChange={(e) => setPortfolioUrl(e.target.value)}
              />
            </div>
            <div>
              <label
                htmlFor="profilePictureUrl"
                className="block text-gray-300 text-sm font-bold mb-2"
              >
                Profile Picture URL
              </label>
              <input
                type="url"
                id="profilePictureUrl"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-white leading-tight focus:outline-none focus:shadow-outline bg-gray-700 border-gray-600"
                placeholder="https://example.com/your-image.jpg"
                value={profilePictureUrl}
                onChange={(e) => setProfilePictureUrl(e.target.value)}
              />
              {profilePictureUrl && (
                <div className="mt-4">
                  <p className="text-gray-400 text-sm mb-2">Preview:</p>
                  <img
                    src={profilePictureUrl}
                    alt="Profile Preview"
                    className="w-24 h-24 rounded-full object-cover border-2 border-teal-500"
                  />
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition duration-300"
              disabled={submitting}
            >
              {submitting ? "Updating Profile..." : "Update Profile"}
            </button>
          </form>
        </div>
      );
    };

    export default ProfileSettings;
