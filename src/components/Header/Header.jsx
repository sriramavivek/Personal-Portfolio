import React from 'react';
import { FaPhone, FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';

const Header = () => {
  return (
    <header className="text-center mb-8 border-b-2 border-gray-300 pb-6">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">Srirama Vivek</h1>
      <div className="text-gray-600 mb-2">Bengaluru, India</div>
      <div className="flex justify-center items-center space-x-6 text-sm">
        <div className="flex items-center space-x-1">
          <FaPhone className="text-blue-600" />
          <span>+91-9110347598</span>
        </div>
        <div className="flex items-center space-x-1">
          <FaEnvelope className="text-blue-600" />
          <span>sriramavivek5@gmail.com</span>
        </div>
        <div className="flex items-center space-x-1">
          <FaLinkedin className="text-blue-600" />
          <span>LinkedIn</span>
        </div>
        <div className="flex items-center space-x-1">
          <FaGithub className="text-blue-600" />
          <span>GitHub</span>
        </div>
      </div>
    </header>
  );
};

export default Header;