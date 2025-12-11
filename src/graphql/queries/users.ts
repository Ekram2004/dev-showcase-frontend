// src/graphql/queries/users.ts (Verification/Update for existing query)
import { gql } from "@apollo/client";

export const GET_USER_PROFILE = gql`
  query GetUserProfile($username: String!) {
    userProfile(username: $username) {
      id # <--- ENSURE ID IS FETCHED
      username
      email
      bio
      githubUrl
      linkedinUrl
      portfolioUrl
      profilePictureUrl
      role {
        id
        name
      }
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
      }
      skills {
        # Fetch UserSkill details
        proficiencyLevel
        skill {
          id
          name
        }
      }
      blogPosts {
        # Fetch BlogPost details (for public view, filter by isPublished on frontend)
        id
        title
        content
        isPublished
        createdAt
      }
    }
  }
`;
