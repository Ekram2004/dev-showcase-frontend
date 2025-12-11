// src/graphql/queries/posts.ts
import { gql } from "@apollo/client";

export const GET_MY_POSTS = gql`
  query GetMyPosts {
    myBlogPosts {
      id
      title
      content
      isPublished
      createdAt
      updatedAt
    }
  }
`;
