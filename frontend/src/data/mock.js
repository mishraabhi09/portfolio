export const portfolioData = {
  personal: {
    name: "Abhinav Mishra",
    title: "Software Engineer | AI & ML Enthusiast",
    photo: "https://customer-assets.emergentagent.com/job_189a4853-0e38-4171-9792-b55415e41b78/artifacts/4zcgwdw6_Normal_passport_photo.jpg",
    tagline: "Building elegant technical solutions with a passion for Product Management",
    email: "abhiimishra1502@gmail.com",
    phone: "+91 6388183227",
    location: "Bengaluru, India",
    linkedin: "http://www.linkedin.com/in/abhinav-mishra-a69a20331",
    github: "https://github.com/mishraabhi09",
    resumeUrl: "/api/download-resume"
  },
  
  about: {
    summary: "Seeking a growth-oriented Software Engineer role where my strong foundation in problem-solving can translate into elegant and highly efficient technical solutions. I am keen to utilize this position as a pathway to bridge the gap between engineering and business, allowing me to develop my innate interest in Product Management and positively impact the complete product lifecycle.",
    interests: ["Psychology", "Painting", "Reading books", "Sports"]
  },
  
  skills: {
    technical: [
      { name: "JavaScript", category: "Language" },
      { name: "Python", category: "Language" },
      { name: "Java", category: "Language" },
      { name: "C++", category: "Language" },
      { name: "HTML", category: "Web" },
      { name: "ReactJS", category: "Framework" },
      { name: "NextJS", category: "Framework" },
      { name: "NodeJS", category: "Backend" },
      { name: "Django Rest Framework", category: "Backend" },
      { name: "Flutter", category: "Mobile" },
      { name: "MongoDB", category: "Database" }
    ],
    soft: [
      { name: "Leadership", icon: "Users" },
      { name: "Teamwork", icon: "UsersRound" },
      { name: "Adaptability", icon: "Zap" },
      { name: "Problem Solver", icon: "Lightbulb" }
    ]
  },
  
  experience: [
    {
      id: 1,
      title: "Student Campus Ambassador Intern",
      company: "Google",
      location: "Bengaluru, India",
      duration: "Aug 2025 - Dec 2025",
      responsibilities: [
        "Drove Gemini feature adoption by hosting webinars and workshops, resulting in an increase in tool sign-ups among the student body.",
        "Designed and executed major campus events (Hackathon, Collaboration Initiative) to showcase Gemini's practical applications, engaging students and generating collaborative projects.",
        "Conducted competitive analysis of existing student tools to tailor content, raising awareness of Gemini's features and maximizing engagement across university social platforms."
      ]
    }
  ],
  
  projects: [
    {
      id: 1,
      name: "Learnify",
      description: "AI-driven MERN edTech platform for instant course creation and tailored learning paths",
      technologies: ["React.js", "Node.js", "Express", "MongoDB", "Redux", "AI/ML"],
      highlights: [
        "Utilized MongoDB for efficient storage of AI-generated content, user data, and records",
        "Developed a React.js frontend with secure authentication and smooth, intuitive learning workflows",
        "Built scalable Node.js/Express APIs to power AI-driven course generation and real-time collaboration",
        "Implemented Redux for streamlined, consistent state management"
      ],
      link: "https://github.com/mishraabhi09",
      github: "https://github.com/mishraabhi09"
    },
    {
      id: 2,
      name: "Swiggy Clone",
      description: "Swiggy-API-powered food discovery platform with city-wide restaurant search",
      technologies: ["Next.js", "React", "Swiggy API", "SSR"],
      highlights: [
        "Developed a fast, SSR-optimized Next.js frontend for smooth browsing",
        "Designed a responsive UI for easy food search and multi-platform presence",
        "Integrated real-time restaurant data using Swiggy's public API"
      ],
      link: "https://github.com/mishraabhi09",
      github: "https://github.com/mishraabhi09"
    },
    {
      id: 3,
      name: "Money Matters",
      description: "Finance management app for tracking income, expenses, and achieving financial goals",
      technologies: ["React", "Chart.js", "Local Storage", "Responsive Design"],
      highlights: [
        "Built a finance management app that breaks down monthly income into needs, wants, and spending insights",
        "Added goal-setting features to help users plan and track financial targets",
        "Integrated interactive charts for clear visualization of income, expenses, and savings"
      ],
      link: "https://github.com/mishraabhi09",
      github: "https://github.com/mishraabhi09"
    }
  ],
  
  education: [
    {
      id: 1,
      degree: "Bachelor of Engineering",
      major: "Artificial Intelligence and Machine Learning",
      institution: "BMS Institute of Technology & Management",
      duration: "2023 - 2027",
      grade: "CGPA: 8.12"
    },
    {
      id: 2,
      degree: "CBSE (XII)",
      major: "Science",
      institution: "Lucknow Public School & Colleges",
      duration: "2021 - 2022",
      grade: "92%"
    },
    {
      id: 3,
      degree: "CBSE (X)",
      major: "Secondary Education",
      institution: "Maharishi Vidya Mandir Sr. Sec. School",
      duration: "2020",
      grade: "88%"
    }
  ]
};