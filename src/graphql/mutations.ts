// src/graphql/mutations.ts
import { gql } from "@apollo/client";

// Project Mutations
export const CREATE_PROJECT = gql`
  mutation CreateProject(
    $name: String!
    $description: String
    $techStack: String
    $projectUrl: String
    $githubRepoUrl: String
    $imageUrl: String
  ) {
    createProject(
      input: {
        name: $name
        description: $description
        techStack: $techStack
        projectUrl: $projectUrl
        githubRepoUrl: $githubRepoUrl
        imageUrl: $imageUrl
      }
    ) {
      id
      name
      description
      techStack
      projectUrl
      githubRepoUrl
      imageUrl
    }
  }
`;

export const UPDATE_PROJECT = gql`
  mutation UpdateProject(
    $id: ID!
    $name: String
    $description: String
    $techStack: String
    $projectUrl: String
    $githubRepoUrl: String
    $imageUrl: String
  ) {
    updateProject(
      id: $id
      projectInput: {
        name: $name
        description: $description
        techStack: $techStack
        projectUrl: $projectUrl
        githubRepoUrl: $githubRepoUrl
        imageUrl: $imageUrl
      }
    ) {
      id
      name
      description
      techStack
      projectUrl
      githubRepoUrl
      imageUrl
    }
  }
`;

export const DELETE_PROJECT = gql`
  mutation DeleteProject($id: ID!) {
    deleteProject(id: $id)
  }
`;
