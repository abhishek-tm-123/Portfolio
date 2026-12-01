
export const portfolioData = {
  personal: {
    name: "Abhishek T M",
    role: "Python Full Stack Developer",
    bio: "Python Full Stack Developer Intern at Luminar Technolab, experienced in building web applications and REST APIs using Django, Django REST Framework, FastAPI, and React.js. Interested in scalable backend systems and AI-powered applications.",
    about: "I am a Computer Science graduate passionate about building practical software solutions. Currently working as a Python Backend Developer Intern at Luminar Technolab, where I develop backend applications using Django and Django REST Framework. I also have experience with FastAPI, React.js, PostgreSQL, and LLM integration. I enjoy solving problems, exploring new technologies, and continuously improving my development skills.",
    email: "abhishektm444@gmail.com",
    github: "https://github.com/abhishek-tm-123",
    linkedin: "https://linkedin.com/in/abhishek-t-m",
    resume: "/Abhishek_TM.pdf",
  },

  skills: {
    known: [
      { name: "Python", icon: "python" },
      { name: "Django", icon: "django" },
      { name: "Django REST Framework", icon: "django" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "React.js", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "JavaScript", icon: "js" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "SQL", icon: "database" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "HTML5", icon: "html" },
      { name: "CSS3", icon: "css" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" }
    ],

    learning: [
      { name: "Advanced Backend Development", icon: "server" },
      { name: "LLM Integration", icon: "brain" },
      { name: "RAG Systems", icon: "database" }
    ]
  },

  learningJourney: [
    {
      title: "Python Backend Developer Intern",
      organization: "Luminar Technolab",
      date: "August 2026 – Present",
      description: "Developing backend applications and REST APIs using Python, Django, and Django REST Framework. Working with database models, serializers, authentication, permissions, and relational database design."
    },
    {
      title: "AI-Powered Application Development",
      organization: "Personal Project",
      date: "2026 – Present",
      description: "Building SmartExp, an AI-powered personal finance application using FastAPI, PostgreSQL, Gemini LLM, and pgvector. Exploring conversational AI, tool calling, and retrieval-augmented generation."
    },
    {
      title: "Full Stack Web Development",
      organization: "Personal Projects",
      date: "2025 – 2026",
      description: "Developed full-stack applications using React.js, FastAPI, PostgreSQL, and modern frontend technologies. Worked on authentication, REST APIs, and interactive dashboards."
    }
  ],

  projects: [
    {
      title: "SmartExp – AI-Powered Personal Finance Tracker",
      description: "An AI-powered personal finance application built with an asynchronous FastAPI backend. Features transaction management, budget tracking, spending analytics, Gemini-powered conversational interactions, multi-turn conversation memory, and semantic expense search using RAG and pgvector.",
      image: "/smartexp.jpeg",
      tech: [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "Neon",
        "pgvector",
        "SQLAlchemy",
        "Alembic",
        "Gemini LLM",
        "JWT Authentication"
      ],
      github: "https://github.com/abhishek-tm-123/smart-exp-v2-backend.git",
      live: "https://expense-tracker-frontend-nine-ruddy.vercel.app/"
    }
  ]
};
