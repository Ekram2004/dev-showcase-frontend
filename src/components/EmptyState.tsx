// src/components/EmptyState.tsx
import React from "react";
import { Link } from "react-router-dom";

interface EmptyStateProps {
  title?: string;
  message: string;
  icon?: React.ReactNode; // Optional icon, e.g., an SVG or Font Awesome icon
  actionText?: string;
  actionLink?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  message,
  icon,
  actionText,
  actionLink,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-gray-800 rounded-lg shadow-md text-gray-400 min-h-[200px]">
      {icon && <div className="text-5xl text-blue-500 mb-4">{icon}</div>}
      {title && (
        <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      )}
      <p className="text-center mb-4">{message}</p>
      {actionLink && actionText && (
        <Link
          to={actionLink}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-200"
        >
          {actionText}
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
