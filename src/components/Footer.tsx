// src/components/Footer.tsx
import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 p-4 text-white text-center mt-8">
      <div className="container mx-auto">
        &copy; {new Date().getFullYear()} DevShowcase. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
