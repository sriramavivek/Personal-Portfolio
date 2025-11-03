// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logo's
import webverseLogo from './assets/company_logo/webverse_logo.png';
import agcLogo from './assets/company_logo/agc_logo.png';
import newtonschoolLogo from './assets/company_logo/newtonschool_logo.png';

// Education Section Logo's
import glaLogo from './assets/education_logo/gla_logo.png';
import bsaLogo from './assets/education_logo/bsa_logo.png';
import vpsLogo from './assets/education_logo/vps_logo.png';

// Project Section Logo's
import githubdetLogo from './assets/work_logo/github_det.png';
import csprepLogo from './assets/work_logo/cs_prep.png';
import movierecLogo from './assets/work_logo/movie_rec.png';
import taskremLogo from './assets/work_logo/task_rem.png';
import npmLogo from './assets/work_logo/npm.png';
import webverLogo from './assets/work_logo/web_dig.png';
import cmLogo from './assets/work_logo/cm.png';
import imagesearchLogo from './assets/work_logo/image_search.png';
import removebgLogo from './assets/work_logo/remove_bg.png';


export const SkillsInfo = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'Python', logo: pythonLogo },
      { name: 'Java', logo: javaLogo },
    ],
  },
  {
    title: 'Web Development',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Node JS', logo: nodejsLogo },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
    ],
  },
  {
    title: 'Tools & Others',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: webverseLogo,
      role: "Web Development Intern",
      company: "Lumbini Technologies Pvt Ltd",
      date: "Oct 2024 - Nov 2024",
      desc: "Developed and deployed the official company website using HTML, CSS, Bootstrap, and JavaScript with a responsive layout. Collaborated with design and product teams to align UI/UX with branding and business goals. Improved site performance and navigation for enhanced user experience and accessibility.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "Bootstrap",
        "UI/UX Design",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: bsaLogo,
      school: "Jain University, Bangalore",
      date: "Year of Graduation: 2026",
      grade: "80%",
      desc: "Currently pursuing Bachelor of Technology in Computer Science and Engineering. Developing strong foundation in programming, software development, and computer science principles including Data Structures, Algorithms, Database Management Systems, and Web Development.",
      degree: "B.Tech in Computer Science and Engineering",
    },
    {
      id: 1,
      img: vpsLogo,
      school: "Sri Chaitanya Junior Kalasala, Hyderabad",
      date: "Year: 2021",
      grade: "84%",
      desc: "Completed intermediate education with focus on Mathematics, Physics, and Chemistry (MPC). Built strong analytical and problem-solving foundation.",
      degree: "Intermediate (MPC)",
    },
    {
      id: 2,
      img: glaLogo,
      school: "Navodaya High School, Hyderabad",
      date: "Year: 2019",
      grade: "98%",
      desc: "Completed secondary education with excellent academic performance, demonstrating strong fundamentals across all subjects.",
      degree: "Class 10th",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Deep Learning-Based Ocular Disease Classification Using InceptionV3",
      description:
        "Developed a deep learning classifier using InceptionV3 and transfer learning to identify Cataract, Glaucoma, Diabetic Retinopathy, and Normal cases. Preprocessed images and applied data augmentation techniques to improve accuracy and generalization. Achieved 88% test accuracy and integrated Grad-CAM to provide visual explanations for prediction.",
      image: githubdetLogo,
      tags: ["Python", "TensorFlow", "Keras", "InceptionV3", "Grad-CAM"],
      github: "https://github.com/sriramavivek/ocular-disease-classification",
      webapp: "https://ocular-disease-classifier.vercel.app/",
    },
    {
      id: 1,
      title: "Cluster-Based False Aggregate Detection System in Wireless Sensor Networks (CBFADS)",
      description:
        "Designed a hierarchical WSN model using CBFADS to enhance energy efficiency, data security, and overall network longevity. Optimized data aggregation and routing via cluster heads, improving transmission reliability and network performance. Achieved higher throughput and accuracy, with reduced packet loss and latency for dependable real-time applications.",
      image: csprepLogo,
      tags: ["Python", "Network Security", "WSN", "Data Aggregation"],
      github: "https://github.com/sriramavivek/cbfads-wsn",
      webapp: "https://cbfads-demo.netlify.app/",
    },
    {
      id: 2,
      title: "PeerUp – MERN Stack University Club Management System",
      description:
        "Designed and implemented a full-stack MERN application for managing student clubs, events, and notifications. Built responsive UI with React.js and developed RESTful APIs using Express.js with MongoDB backend. Integrated authentication, session management, and admin controls; deployed and tested locally for reliability.",
      image: movierecLogo,
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript"],
      github: "https://github.com/sriramavivek/peerup-mern",
      webapp: "https://peerup-club-management.vercel.app/",
    },
  ];  