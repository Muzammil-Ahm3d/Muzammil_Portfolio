// Mock data for portfolio - to be replaced with backend later

export const personalInfo = {
  name: "Muzammil Ahmed",
  title: "Data Science & CS Student | Project Manager",
  tagline: "Turning data into insights, and ideas into impact",
  email: "mdmuzammilahmed254@gmail.com",
  location: "Hyderabad, Telangana, India",
  linkedin: "https://www.linkedin.com/in/muzammil-ahmed-mohammed/",
  github: "https://github.com/Muzammil-Ahm3d",
  resumeUrl: "/api/resume/download",
  about: "Final-year Computer Science and Data Science student with hands-on experience managing cross-functional projects in a startup environment. Skilled in project coordination, workflow automation, and stakeholder management, with a proven record of improving efficiency and delivering impactful results. Promoted from intern to full-time Project Manager, showcasing adaptability and a continuous learning mindset. Eager to take the next step in a dynamic, growth-driven tech environment where I can contribute to large-scale projects, expand my expertise, and build a long-term career in technology and innovation."
};

export const skills = {
  technical: [
    { name: "Python", category: "Programming" },
    { name: "JavaScript", category: "Programming" },
    { name: "React.js", category: "Frontend" },
    { name: "Node.js", category: "Backend" },
    { name: "Flask", category: "Backend" },
    { name: "MongoDB", category: "Database" },
    { name: "SQL", category: "Database" },
    { name: "Pandas", category: "Data Science" },
    { name: "NumPy", category: "Data Science" },
    { name: "Scikit-Learn", category: "Data Science" },
    { name: "Streamlit", category: "Data Science" },
    { name: "Plotly", category: "Visualization" },
    { name: "Matplotlib", category: "Visualization" },
    { name: "OpenCV", category: "Computer Vision" },
    { name: "RESTful APIs", category: "Backend" },
    { name: "Git & GitHub", category: "Tools" },
    { name: "Google Gemini API", category: "AI/ML" },
  ],
  soft: [
    "Project Coordination",
    "Workflow Automation",
    "Stakeholder Management",
    "Team Collaboration",
    "Problem-Solving",
    "Analytical Thinking",
    "Adaptability",
    "Mentoring"
  ]
};

export const experience = [
  {
    id: 1,
    role: "Project Manager",
    company: "CODTECH IT SOLUTIONS Start-up",
    location: "Hyderabad, India",
    startDate: "August 2024",
    endDate: "September 2025",
    current: false,
    responsibilities: [
      "Conducted exploratory data analysis on intern performance and project datasets, improving reporting efficiency",
      "Led cross-functional teams (developers, designers, interns) to deliver internal automation tools",
      "Designed and implemented a certificate verification system, ensuring 96% accuracy in live deployment",
      "Balanced technical execution with project management responsibilities (task allocation, timelines, resource coordination)"
    ]
  },
  {
    id: 2,
    role: "Data Analyst (Intern)",
    company: "CODTECH IT SOLUTIONS Start-up",
    location: "Hyderabad, India",
    startDate: "May 2024",
    endDate: "August 2024",
    current: false,
    responsibilities: [
      "Conducted exploratory data analysis on intern performance and project datasets, improving reporting efficiency",
      "Presented actionable insights to senior mentors, reducing manual certificate errors by 90%"
    ]
  }
];

export const education = [
  {
    id: 1,
    degree: "Computer Science and Data Science",
    institution: "Sri Indu College of Engineering and Technology",
    location: "Hyderabad, India",
    startDate: "November 2022",
    endDate: "June 2026",
    gpa: "8.3/10.00"
  },
  {
    id: 2,
    degree: "Intermediate (+1 & +2) Education",
    institution: "Narayana Jr College",
    location: "Hyderabad, India",
    startDate: "June 2020",
    endDate: "April 2022",
    gpa: "92%"
  },
  {
    id: 3,
    degree: "Secondary School Certificate",
    institution: "Bhashyam High School",
    location: "Hyderabad, India",
    startDate: "",
    endDate: "April 2020",
    gpa: "10/10"
  }
];

export const projects = [
  {
    id: 1,
    title: "Intelligent Data Visualization Platform with AI Copilot",
    shortDescription: "AI-powered data analytics and visualization platform with automated insights discovery",
    fullDescription: "An intelligent platform that reduces manual EDA effort by 70-80% through automation of outlier detection, correlation analysis, KPI extraction, and dashboard generation. Features a natural language AI copilot for instant insight discovery without SQL or Python scripting.",
    technologies: ["Python", "Streamlit", "Pandas", "NumPy", "Plotly", "Scikit-Learn", "Google Gemini API", "Git"],
    achievements: [
      "Reduced manual EDA effort by 70-80% through automation",
      "Enabled natural language querying via AI copilot",
      "Improved analytical decision speed by 3x through intelligent chart selection"
    ],
    githubUrl: "https://github.com/Muzammil-Ahm3d/Intelligent-Data-Visualization",
    liveUrl: null,
    completedDate: "December 2025",
    featured: true,
    images: [
      "/images/projects/idv-1.jpg",
      "/images/projects/idv-2.jpg",
      "/images/projects/idv-3.jpg"
    ]
  }
];

export const certifications = [
  {
    id: 1,
    name: "Data Science Essentials",
    issuer: "Cisco",
    date: "December 2025",
    driveLink: "https://drive.google.com/file/d/1GXvW0Mo0AnXEvx7Oqq1Gfe9DvU3ftuNV/view?usp=drive_link"
  },
  {
    id: 2,
    name: "Generative AI",
    issuer: "Certified",
    date: "August 2025",
    driveLink: "https://drive.google.com/file/d/1EuRUr7sAxmnH7C34g1pOaJoD8-K6a6U1/view?usp=sharing"
  },
  {
    id: 3,
    name: "Hackathon-X",
    issuer: "National Cyber Security Research Council",
    date: "March 2025",
    driveLink: "https://drive.google.com/file/d/11Ixv11PJicvLRb3ugnGmQPkb85MQ3pJg/view?usp=sharing"
  },
  {
    id: 4,
    name: "Data Analyst Contest - Winner",
    issuer: "Sri Indu College",
    date: "March 2024",
    driveLink: "https://drive.google.com/file/d/1t1TcyAFIhwRvpaA8_4Al4J4kNXcYr5kg/view?usp=sharing"
  },
  {
    id: 5,
    name: "Event Organizer",
    issuer: "Sri Indu College",
    date: "March 2024",
    driveLink: "https://drive.google.com/file/d/13vLobcRbcUPHYM364vsJmCOSkIr8NFG7/view?usp=sharing"
  },
  {
    id: 6,
    name: "CCTV Motion Detection Model",
    issuer: "Certified",
    date: "May 2023",
    driveLink: "https://drive.google.com/file/d/15A7QYvHCs6-IjuXlIFer89tr-H0vMRdo/view?usp=sharing"
  }
];

export const achievements = [
  {
    id: 1,
    title: "Data Analyst of The Year",
    organization: "Sri Indu College of Engineering and Technology",
    date: "March 2024",
    description: "Secured 1st place in an institute-wide Data Analytics Contest. Successfully completed 10 analytical tasks with accurate results ahead of all other participants. Recognized with a certificate, shield, and monetary award."
  },
  {
    id: 2,
    title: "Hackathon-X National Finals - Top 15",
    organization: "National Cyber Security Research Council",
    date: "March 2025",
    description: "Advanced to the national finals (top 20 teams out of 70+ in regional round). Secured a top-15 position in the final round, demonstrating strong team collaboration, rapid problem-solving, and adaptability to cybersecurity challenges."
  },
  {
    id: 3,
    title: "SANKALP Event Organizer",
    organization: "Sri Indu College of Engineering and Technology",
    date: "March 2024",
    description: "Played a key role in organizing SANKALP, a technical event. Coordinated event logistics, managed communication among departments, and ensured smooth execution for over 1000+ participants."
  }
];
