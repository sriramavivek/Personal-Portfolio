import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: "Deep Learning-Based Ocular Disease Classification Using InceptionV3",
      duration: "Jan 2025 – May 2025",
      tech: "Python, TensorFlow, Keras, InceptionV3, Grad-CAM",
      points: [
        "Developed a deep learning classifier using InceptionV3 and transfer learning to identify Cataract, Glaucoma, Diabetic Retinopathy, and Normal cases.",
        "Preprocessed images and applied data augmentation techniques to improve accuracy and generalization.",
        "Achieved 88% test accuracy and integrated Grad-CAM to provide visual explanations for prediction."
      ]
    },
    {
      title: "Cluster-Based False Aggregate Detection System in Wireless Sensor Networks (CBFADS)",
      duration: "May 2024 – Jun 2024",
      tech: "Python",
      points: [
        "Designed a hierarchical WSN model using CBFADS to enhance energy efficiency, data security, and overall network longevity.",
        "Optimized data aggregation and routing via cluster heads, improving transmission reliability and network performance.",
        "Achieved higher throughput and accuracy, with reduced packet loss and latency for dependable real-time applications."
      ]
    },
    {
      title: "PeerUp – MERN Stack University Club Management System",
      duration: "Nov 2024 – May 2025",
      tech: "React.js, Node.js, Express.js, MongoDB, JavaScript",
      points: [
        "Designed and implemented a full-stack MERN application for managing student clubs, events, and notifications.",
        "Built responsive UI with React.js and developed RESTful APIs using Express.js with MongoDB backend.",
        "Integrated authentication, session management, and admin controls; deployed and tested locally for reliability."
      ]
    }
  ];

  return (
    <section className="mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b border-gray-300 pb-2">PROJECTS</h2>
      <div className="space-y-6">
        {projects.map((project, index) => (
          <div key={index} className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">{project.title}</h3>
            <p className="text-gray-600 text-sm mb-2">{project.duration} — {project.tech}</p>
            <ul className="space-y-2 text-gray-700">
              {project.points.map((point, pointIndex) => (
                <li key={pointIndex} className="flex items-start">
                  <span className="text-blue-600 mr-2">–</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;