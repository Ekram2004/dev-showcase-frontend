// src/pages/dashboard/InquiryManagement.tsx
import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client/react';
// Make sure useApolloClient is imported
import { useApolloClient } from '@apollo/client/react';
import { useAuth } from '@/context/AuthContext';
import {
  GET_MY_INQUIRIES_RECEIVED,
  GET_MY_INQUIRIES_SENT,
  GET_UNREAD_INQUIRIES_COUNT,
} from "@/graphql/queries/inquiries";
import {
  MARK_INQUIRY_READ_MUTATION,
  DELETE_INQUIRY_MUTATION,
} from '@/graphql/mutations/inquiries';
import { Link } from 'react-router-dom'; // For linking to developer profiles
import LoadingSpinner from '@/components/LoadingSpinner';

interface Inquiry {
  id: string;
  subject: string;
  message: string;
  readStatus: boolean;
  sentAt: string;
  sender: {
    id: string;
    username: string;
    profilePictureUrl?: string;
  };
  receiver: {
    id: string;
    username: string;
    profilePictureUrl?: string;
  };
}

const InquiryManagement: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<"received" | "sent">("received");

  // Queries for received and sent inquiries
  const {
    loading: receivedLoading,
    error: receivedError,
    data: receivedData,
    refetch: refetchReceived,
  } = useQuery(GET_MY_INQUIRIES_RECEIVED, {
    skip: !user?.id || activeTab !== "received",
    fetchPolicy: "cache-and-network",
  });

  const {
    loading: sentLoading,
    error: sentError,
    data: sentData,
    refetch: refetchSent,
  } = useQuery(GET_MY_INQUIRIES_SENT, {
    skip: !user?.id || activeTab !== "sent",
    fetchPolicy: "cache-and-network",
  });

  const apolloClient = useApolloClient(); // Get Apollo Client instance

  // Mutations
  const [markInquiryRead] = useMutation(MARK_INQUIRY_READ_MUTATION, {
    onCompleted: () => {
      refetchReceived(); // Refresh received inquiries after status change
      apolloClient.refetchQueries({
        // Use apolloClient.refetchQueries to update the Navbar count
        include: [GET_UNREAD_INQUIRIES_COUNT],
      });
    },
    onError: (err) => alert(`Error updating read status: ${err.message}`),
  });

  const [deleteInquiry] = useMutation(DELETE_INQUIRY_MUTATION, {
    onCompleted: () => {
      alert("Inquiry deleted successfully!");
      refetchReceived(); // Refresh both lists, as deleted might be from either
      refetchSent();
      apolloClient.refetchQueries({
        // Use apolloClient.refetchQueries to update the Navbar count
        include: [GET_UNREAD_INQUIRIES_COUNT],
      });
    },
    onError: (err) => alert(`Error deleting inquiry: ${err.message}`),
  });

  const handleMarkRead = async (id: string, currentStatus: boolean) => {
    try {
      await markInquiryRead({
        variables: { id, readStatus: !currentStatus },
      });
    } catch (err) {
      // Error handled by onError
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this inquiry?"))
      return;
    try {
      await deleteInquiry({ variables: { id } });
    } catch (err) {
      // Error handled by onError
    }
  };

  if (!user) {
    return (
      <div className="container mx-auto p-4 text-white">
        <p>Please log in to manage your inquiries.</p>
      </div>
    );
  }

  const inquiriesReceived: Inquiry[] = receivedData?.myInquiriesReceived || [];
  const inquiriesSent: Inquiry[] = sentData?.myInquiriesSent || [];

  return (
    <div className="container mx-auto p-4 text-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-white">Your Inquiries</h1>

      {/* Tabs */}
      <div className="flex border-b border-gray-700 mb-6">
        <button
          className={`py-3 px-6 text-lg font-medium transition-colors duration-200 ${
            activeTab === "received"
              ? "border-b-2 border-blue-500 text-blue-400"
              : "text-gray-400 hover:text-gray-300"
          }`}
          onClick={() => setActiveTab("received")}
        >
          Received ({inquiriesReceived.filter((i) => !i.readStatus).length})
        </button>
        <button
          className={`py-3 px-6 text-lg font-medium transition-colors duration-200 ${
            activeTab === "sent"
              ? "border-b-2 border-blue-500 text-blue-400"
              : "text-gray-400 hover:text-gray-300"
          }`}
          onClick={() => setActiveTab("sent")}
        >
          Sent ({inquiriesSent.length})
        </button>
      </div>

      {/* Content based on active tab */}
      <div className="bg-gray-800 shadow-lg rounded-lg p-6">
        {activeTab === "received" && (
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-white">
              Inquiries Received
            </h2>
            {receivedLoading &&  <LoadingSpinner message="Loading received inquiries..." size="sm" />} {/* <--- USE SPINNER */}
            {receivedError && (
              <p className="text-red-500">Error: {receivedError.message}</p>
            )}
            {!receivedLoading && inquiriesReceived.length === 0 ? (
              <p className="text-gray-400">No inquiries received yet.</p>
            ) : (
              <ul>
                {inquiriesReceived.map((inquiry) => (
                  <li
                    key={inquiry.id}
                    className={`p-4 border-b border-gray-700 last:border-b-0 ${
                      !inquiry.readStatus
                        ? "bg-gray-700 border-l-4 border-blue-500"
                        : "bg-gray-800"
                    } rounded-md mb-2`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span
                        className={`text-lg font-semibold ${
                          !inquiry.readStatus ? "text-white" : "text-gray-300"
                        }`}
                      >
                        Subject: {inquiry.subject}
                      </span>
                      <span className="text-gray-500 text-sm">
                        {new Date(inquiry.sentAt).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-gray-400 mb-2">
                      From:{" "}
                      <Link
                        to={`/developers/${inquiry.sender.username}`}
                        className="text-blue-400 hover:underline"
                      >
                        {inquiry.sender.username}
                      </Link>
                    </p>
                    <p className="text-gray-300 mb-4">{inquiry.message}</p>
                    <div className="flex space-x-3">
                      <button
                        onClick={() =>
                          handleMarkRead(inquiry.id, inquiry.readStatus)
                        }
                        className={`px-3 py-1 rounded-md text-sm transition duration-200 ${
                          inquiry.readStatus
                            ? "bg-blue-600 hover:bg-blue-700"
                            : "bg-gray-600 hover:bg-gray-700"
                        } text-white`}
                      >
                        {inquiry.readStatus ? "Mark Unread" : "Mark Read"}
                      </button>
                      <button
                        onClick={() => handleDelete(inquiry.id)}
                        className="bg-red-600 text-white px-3 py-1 rounded-md text-sm hover:bg-red-700 transition duration-200"
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {activeTab === "sent" && (
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-white">
              Inquiries Sent
            </h2>
            {sentLoading && <p>Loading sent inquiries...</p>}
            {sentError && (
              <p className="text-red-500">Error: {sentError.message}</p>
            )}
            {!sentLoading && inquiriesSent.length === 0 ? (
              <p className="text-gray-400">No inquiries sent yet.</p>
            ) : (
              <ul>
                {inquiriesSent.map((inquiry) => (
                  <li
                    key={inquiry.id}
                    className="p-4 border-b border-gray-700 last:border-b-0 bg-gray-800 rounded-md mb-2"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-lg font-semibold text-gray-300">
                        Subject: {inquiry.subject}
                      </span>
                      <span className="text-gray-500 text-sm">
                        {new Date(inquiry.sentAt).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-gray-400 mb-2">
                      To:{" "}
                      <Link
                        to={`/developers/${inquiry.receiver.username}`}
                        className="text-blue-400 hover:underline"
                      >
                        {inquiry.receiver.username}
                      </Link>{" "}
                      ({inquiry.readStatus ? "Read" : "Unread"})
                    </p>
                    <p className="text-gray-300 mb-4">{inquiry.message}</p>
                    <button
                      onClick={() => handleDelete(inquiry.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded-md text-sm hover:bg-red-700 transition duration-200"
                    >
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default InquiryManagement;