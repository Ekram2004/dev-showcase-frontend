import React, { useState } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import { useAuth } from "@/context/AuthContext";

import { GET_MY_SKILLS } from "@/graphql/queries/skills";
import {
  ADD_SKILL_TO_PROFILE,
  UPDATE_SKILL,
  DELETE_SKILL,
} from "@/graphql/mutations/skills";

const proficiencyLevels = ["beginner", "intermediate", "expert"] as const;

interface Skill {
  skill: {
    id: string;
    name: string;
  };
  proficiencyLevel: string;
}

const SkillsManagement: React.FC = () => {
  const { user } = useAuth();
  const [selectedSkillId, setSelectedSkillId] = useState<string>("");
  const [selectedLevel, setSelectedLevel] = useState<string>("beginner");
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [editingLevel, setEditingLevel] = useState<string>("beginner");

  const { loading, error, data } = useQuery(GET_MY_SKILLS, {
    skip: !user?.id,
    fetchPolicy: "cache-and-network",
  });

  const [addSkillToProfile, { loading: addingSkill }] = useMutation(
    ADD_SKILL_TO_PROFILE,
    {
      refetchQueries: ["GetMySkills"],
      onCompleted: () => {
        alert("Skill added successfully!");
        setSelectedSkillId("");
        setSelectedLevel("beginner");
      },
      onError: (err) => alert(`Error adding skill: ${err.message}`),
    }
  );

  const [updateSkill] = useMutation(UPDATE_SKILL, {
    refetchQueries: ["GetMySkills"],
    onCompleted: () => {
      alert("Skill updated successfully!");
      setEditingSkill(null);
    },
    onError: (err) => alert(`Error updating skill: ${err.message}`),
  });

  const [removeSkillFromProfile] = useMutation(DELETE_SKILL, {
    refetchQueries: ["GetMySkills"],
    onCompleted: () => alert("Skill deleted successfully!"),
    onError: (err) => alert(`Error deleting skill: ${err.message}`),
  });

  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSkillId) return alert("Please select a skill.");
    await addSkillToProfile({
      variables: { skillId: selectedSkillId, proficiencyLevel: selectedLevel },
    });
  };

  const handleEditClick = (skill: Skill) => {
    setEditingSkill(skill);
    setEditingLevel(skill.proficiencyLevel);
  };

  const handleUpdateSkill = async () => {
    if (!editingSkill) return;
    await updateSkill({
      variables: {
        skillId: editingSkill.skill.id,
        proficiencyLevel: editingLevel,
      },
    });
  };

  const handleDeleteSkill = async (skill: Skill) => {
    if (!window.confirm("Are you sure you want to delete this skill?")) return;
    await removeSkillFromProfile({ variables: { skillId: skill.skill.id } });
  };

  if (!user)
    return <p className="text-white">Please log in to manage your skills.</p>;
  if (loading) return <p className="text-white">Loading skills...</p>;
  if (error) return <p className="text-red-500">Error: {error.message}</p>;

  const mySkills: Skill[] = data?.mySkills ?? [];

  return (
    <div className="p-4 text-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-white">Manage Your Skills</h1>

      {/* Add Skill */}
      <div className="bg-gray-800 p-6 rounded-lg mb-6 flex flex-col sm:flex-row gap-2">
        <select
          value={selectedSkillId}
          onChange={(e) => setSelectedSkillId(e.target.value)}
          className="p-2 border rounded bg-gray-700 text-white"
        >
          <option value="">Select a skill</option>
          <option value="1">JavaScript</option>
          <option value="2">React</option>
          <option value="3">GraphQL</option>
          <option value="4">Vue.js</option>
          <option value="5">Angular</option>
          <option value="6">PostgreSQL</option>
          <option value="7">MongoDB</option>
          <option value="8">MySQL</option>
          <option value="9">AWS</option>
          <option value="10">Azure</option>
          <option value="11">Docker</option>
          <option value="12">Git</option>
          <option value="13">RESTful APIs</option>
          <option value="14">TypeScript</option>
          <option value="15">CSS</option>
        </select>

        <select
          value={selectedLevel}
          onChange={(e) => setSelectedLevel(e.target.value)}
          className="p-2 border rounded bg-gray-700 text-white"
        >
          {proficiencyLevels.map((level) => (
            <option key={level} value={level}>
              {level.charAt(0).toUpperCase() + level.slice(1)}
            </option>
          ))}
        </select>

        <button
          onClick={handleAddSkill}
          disabled={addingSkill}
          className="px-4 py-2 bg-teal-500 text-white rounded hover:bg-teal-600 transition"
        >
          {addingSkill ? "Adding..." : "Add Skill"}
        </button>
      </div>

      {/* Skills List */}
      <div className="bg-gray-800 p-6 rounded-lg">
        <h2 className="text-2xl font-semibold mb-4 text-white">Your Skills</h2>
        {mySkills.length === 0 ? (
          <p className="text-gray-400">
            You haven't added any skills yet. Add one above!
          </p>
        ) : (
          <ul>
            {mySkills.map((skill) => (
              <li
                key={skill.skill.id}
                className="flex justify-between items-center p-3 border-b border-gray-700"
              >
                <span className="text-white">{skill.skill.name}</span>

                {editingSkill?.skill.id === skill.skill.id ? (
                  <select
                    value={editingLevel}
                    onChange={(e) => setEditingLevel(e.target.value)}
                    className="p-2 border rounded bg-gray-700 text-white"
                  >
                    {proficiencyLevels.map((level) => (
                      <option key={level} value={level}>
                        {level.charAt(0).toUpperCase() + level.slice(1)}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span className="text-gray-400">
                    {skill.proficiencyLevel}
                  </span>
                )}

                <div className="flex gap-2">
                  {editingSkill?.skill.id === skill.skill.id ? (
                    <>
                      <button
                        onClick={handleUpdateSkill}
                        className="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingSkill(null)}
                        className="bg-gray-500 text-white px-2 py-1 rounded hover:bg-gray-600"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleEditClick(skill)}
                        className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteSkill(skill)}
                        className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default SkillsManagement;
