// src/components/LoadingSpinner.tsx
import React from "react";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg" | "xl"; // Define size options
  color?: string; // Tailwind color class, e.g., 'text-blue-500'
  message?: string; // Optional message to display below the spinner
  fullScreen?: boolean; // If true, centers the spinner on the screen
}

const sizeClasses = {
  sm: "w-4 h-4 border-2",
  md: "w-8 h-8 border-4",
  lg: "w-12 h-12 border-4",
  xl: "w-16 h-16 border-8",
};

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = "md",
  color = "text-blue-500",
  message,
  fullScreen = false,
}) => {
  const spinnerClass = `${sizeClasses[size]} ${color} border-current border-t-transparent rounded-full animate-spin`;
  const containerClass = fullScreen
    ? "fixed inset-0 flex flex-col items-center justify-center bg-gray-900 bg-opacity-75 z-50"
    : "flex flex-col items-center justify-center"; // Default to relative positioning

  return (
    <div className={containerClass}>
      <div className={spinnerClass} role="status">
        <span className="sr-only">Loading...</span>
      </div>
      {message && (
        <p className="mt-3 text-lg font-medium text-gray-300">{message}</p>
      )}
    </div>
  );
};

export default LoadingSpinner;
