// src/graphql/mutations/inquiries.ts
import { gql } from "@apollo/client";

export const SEND_INQUIRY_MUTATION = gql`
  mutation SendInquiry($receiverId: ID!, $subject: String!, $message: String!) {
    sendInquiry(receiverId: $receiverId, subject: $subject, message: $message) {
      # Matches your schema
      id
      subject
      sentAt
      readStatus
      sender {
        id
        username
      }
      receiver {
        id
        username
      }
    }
  }
`;

export const MARK_INQUIRY_READ_MUTATION = gql`
  mutation MarkInquiryRead($id: ID!, $readStatus: Boolean!) {
    markInquiryRead(id: $id, readStatus: $readStatus) {
      # Matches your schema
      id
      readStatus
    }
  }
`;

export const DELETE_INQUIRY_MUTATION = gql`
  mutation DeleteInquiry($id: ID!) {
    deleteInquiry(id: $id) # Matches your schema, returns Boolean!
  }
`;
