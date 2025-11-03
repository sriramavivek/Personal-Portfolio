import React from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';

const Internship = () => {
  return (
    <section className="mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b border-gray-300 pb-2">INTERNSHIP</h2>
      <div className="bg-gray-50 p-6 rounded-lg">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-semibold text-gray-800">Web Development Intern</h3>
          <FaExternalLinkAlt className="text-blue-600 cursor-pointer" />
        </div>
        <p className="text-gray-600 font-medium mb-3">Lumbini Technologies Pvt Ltd – Remote (Oct 2024 – Nov 2024)</p>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-start">
            <span className="text-blue-600 mr-2">•</span>
            Developed and deployed the official company website using HTML, CSS, Bootstrap, and JavaScript with a responsive layout.
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 mr-2">•</span>
            Collaborated with design and product teams to align UI/UX with branding and business goals.
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 mr-2">•</span>
            Improved site performance and navigation for enhanced user experience and accessibility.
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Internship;