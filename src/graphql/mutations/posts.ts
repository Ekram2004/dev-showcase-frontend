// src/graphql/mutations/posts.ts
import { gql } from "@apollo/client";



export const CREATE_BLOG_POST = gql`
  mutation CreateBlogPost($input: BlogPostInput!) {
    createBlogPost(input: $input) {
      id
      user {
        id
        username
      }
      title
      content
      isPublished
      createdAt
      updatedAt
    }
  }
`;


export const UPDATE_BLOG_POST = gql`
  mutation UpdateBlogPost($id: ID!, $input: BlogPostUpdateInput!) {
    updateBlogPost(id: $id, input: $input) {
      id
      title
      content
      isPublished
      updatedAt
    }
  }
`;

export const DELETE_POST = gql`
  mutation DeletePost($id: ID!) {
    deleteBlogPost(id: $id)
  }
`;
