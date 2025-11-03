import React from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';

const Certifications = () => {
  const certifications = [
    {
      title: "An Introduction to Interactive Programming in Python",
      provider: "Coursera – Rice University",
      date: "August 2023"
    },
    {
      title: "Introduction to Java",
      provider: "Coursera",
      date: "June 2023"
    },
    {
      title: "C for Everyone: Structured Programming",
      provider: "Coursera – University of California, Santa Cruz",
      date: "May 2023"
    },
    {
      title: "AI Tools Workshop – Be10x",
      provider: "",
      date: ""
    }
  ];

  return (
    <section className="mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b border-gray-300 pb-2">CERTIFICATIONS</h2>
      <div className="space-y-3">
        {certifications.map((cert, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <h3 className="font-medium text-gray-800">{cert.title}</h3>
              {cert.provider && <p className="text-gray-600 text-sm">{cert.provider}{cert.date && `, ${cert.date}`}</p>}
            </div>
            <FaExternalLinkAlt className="text-blue-600 cursor-pointer" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;