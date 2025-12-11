// src/graphql/queries/publicPosts.ts
import { gql } from "@apollo/client";

export const GET_ALL_PUBLISHED_POSTS = gql`
  query GetAllPublishedPosts {
    getAllPosts {
      id
      title
      content
      isPublished
      createdAt
      user {
        id
        username
        profilePictureUrl
      }
    }
  }
`;
// src/graphql/queries/publicPosts.ts
export const GET_SINGLE_POST_BY_ID = gql`
  query GetSinglePost($id: ID!) {
    blogPost(id: $id) {
      id
      title
      content
      isPublished
      createdAt
      user {
        id
        username
        profilePictureUrl
      }
    }
  }
`;

