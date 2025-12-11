// src/graphql/queries.ts
import { gql } from "@apollo/client";

// Query to get a list of all developers (users)
export const GET_ALL_DEVELOPERS = gql`
  query GetAllDevelopers {
    users {
      id
      username
      email
      bio
      githubUrl
      linkedinUrl
      portfolioUrl
      profilePictureUrl
    }
  }
`;

// Query to get a single developer's full public profile by username
export const GET_DEVELOPER_PROFILE = gql`
  query GetDeveloperProfile($username: String!) {
    userProfile(username: $username) {
      id
      username
      email
      bio
      githubUrl
      linkedinUrl
      portfolioUrl
      profilePictureUrl
      createdAt
      updatedAt
      projects {
        id
        name
        description
        techStack
        projectUrl
        githubRepoUrl
        imageUrl
        createdAt
        updatedAt
      }
      skills {
        skill {
          id
          name
        }
        proficiencyLevel
      }
      blogPosts {
        id
        title
        content
        isPublished
        createdAt
        updatedAt
      }
    }
  }
`;
