// src/components/ContactDeveloperForm.tsx
import React, { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { SEND_INQUIRY_MUTATION } from "@/graphql/mutations/inquiries";
import { useAuth } from "@/context/AuthContext";
import { Link } from "react-router-dom";

interface ContactDeveloperFormProps {
  receiverId: string;
  receiverUsername: string;
  onInquirySent?: () => void;
}

const ContactDeveloperForm: React.FC<ContactDeveloperFormProps> = ({
  receiverId,
  receiverUsername,
  onInquirySent,
}) => {
  const { user } = useAuth();
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const [sendInquiry] = useMutation(SEND_INQUIRY_MUTATION, {
    onCompleted: () => {
      alert(`Inquiry sent to ${receiverUsername} successfully!`);
      setSubject("");
      setMessage("");
      setIsSending(false);
      onInquirySent?.();
    },
    onError: (err) => {
      alert(`Error sending inquiry: ${err.message}`);
      setIsSending(false);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) {
      alert("Subject and message cannot be empty.");
      return;
    }
    if (!user) {
      alert("You must be logged in to send an inquiry.");
      return;
    }
    if (user.id === receiverId) {
      alert("You cannot send an inquiry to yourself.");
      return;
    }

    setIsSending(true);
    try {
      await sendInquiry({
        variables: { receiverId, subject, message },
      });
    } catch {
      // error handled by onError
    }
  };

  if (!user) {
    return (
      <div className="bg-gray-700 rounded-lg p-6 text-gray-300">
        <p className="text-xl font-semibold mb-4 text-teal-300">
          Contact {receiverUsername}
        </p>
        <p>
          Please{" "}
          <Link to="/login" className="text-teal-400 hover:underline">
            log in
          </Link>{" "}
          to send an inquiry to {receiverUsername}.
        </p>
      </div>
    );
  }

  if (user.id === receiverId) {
    return (
      <div className="bg-gray-700 rounded-lg p-6 text-gray-300">
        <p className="text-xl font-semibold mb-4 text-teal-300">
          Contact {receiverUsername}
        </p>
        <p>
          You are viewing your own profile. You cannot send an inquiry to
          yourself.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gray-700 rounded-lg shadow-lg p-6">
      <h3 className="text-2xl font-semibold text-teal-300 mb-4">
        Send an Inquiry to {receiverUsername}
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="subject"
            className="block text-gray-300 text-sm font-bold mb-2"
          >
            Subject
          </label>
          <input
            type="text"
            id="subject"
            className="w-full p-3 border border-gray-600 rounded-md bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
            disabled={isSending}
          />
        </div>
        <div>
          <label
            htmlFor="message"
            className="block text-gray-300 text-sm font-bold mb-2"
          >
            Message
          </label>
          <textarea
            id="message"
            rows={5}
            className="w-full p-3 border border-gray-600 rounded-md bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            disabled={isSending}
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full bg-teal-500 text-white px-5 py-3 rounded-md hover:bg-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-300 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isSending}
        >
          {isSending ? "Sending..." : `Send Message to ${receiverUsername}`}
        </button>
      </form>
    </div>
  );
};

export default ContactDeveloperForm;
