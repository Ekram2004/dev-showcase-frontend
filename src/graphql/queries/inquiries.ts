// src/graphql/queries/inquiries.ts
import { gql } from "@apollo/client";

// Fragments for re-using User details in Inquiry queries
// Assuming User type has these fields in your schema.
const USER_FIELDS_FRAGMENT = gql`
  fragment UserFields on User {
    id
    username
    profilePictureUrl
    email # Potentially useful for sender/receiver info
  }
`;

// Query to get all inquiries received by the current user
export const GET_MY_INQUIRIES_RECEIVED = gql`
  query GetMyInquiriesReceived {
    myInquiriesReceived {
      # Matches your schema: Query.myInquiriesReceived
      id
      subject
      message
      readStatus # Matches your schema: Inquiry.readStatus
      sentAt
      sender {
        # Fetch sender details
        ...UserFields
      }
      receiver {
        # Fetch receiver details (should be current user)
        ...UserFields
      }
    }
  }
  ${USER_FIELDS_FRAGMENT}
`;

// Query to get all inquiries sent by the current user
export const GET_MY_INQUIRIES_SENT = gql`
  query GetMyInquiriesSent {
    myInquiriesSent {
      # Matches your schema: Query.myInquiriesSent
      id
      subject
      message
      readStatus
      sentAt
      sender {
        # Fetch sender details (should be current user)
        ...UserFields
      }
      receiver {
        # Fetch receiver details
        ...UserFields
      }
    }
  }
  ${USER_FIELDS_FRAGMENT}
`;
export const GET_UNREAD_INQUIRIES_COUNT = gql`
  query GetUnreadInquiriesCount {
    myInquiriesReceived {
      id
      readStatus
    }
  }
`;