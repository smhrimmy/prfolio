import { ResumeData } from './types';

export const RESUME_DATA: ResumeData = {
  name: "Prajwal DL",
  contact: {
    phone: "+91 8105561638",
    email: "pdlkpt@gmail.com",
    linkedin: "https://www.linkedin.com/in/prajwal-d-l-118198370/",
    portfolio: "https://pdl-portfolio.vercel.app/"
  },
  summary: "Ready to apply skills in web development, troubleshooting, and API development. Quick learner with strong problem-solving abilities, eager to contribute and grow in a dynamic role.",
  skills: [
    {
      title: "Core",
      skills: ["Frontend Development", "Backend Development", "Full Stack Engineering"]
    },
    {
      title: "Soft Skills",
      skills: ["Multi-tasking", "Quick Learner", "Problem Solving"]
    },
    {
      title: "Technical",
      skills: ["Software Debugging", "Troubleshooting", "API Development", "React", "Next.js", "PHP", "MySQL"]
    }
  ],
  experience: [
    {
      role: "Freelancer",
      company: "Self Employed",
      duration: "12/2024 - Present",
      location: "Mangalore, KA",
      points: [
        "Projects span freelance career and personal development efforts.",
        "Includes real client solutions and experimental builds demonstrating innovation.",
        "Focused on UI/UX excellence and full-stack engineering.",
        "Analyzed user feedback to gather input and identify areas for improvement."
      ]
    },
    {
      role: "Junior Support Engineer",
      company: "Glowtouch Technologies",
      duration: "08/2024 - 12/2024",
      location: "Mangalore, KA",
      points: [
        "Delivered live chat support, resolving hosting, domain, and website issues.",
        "Troubleshot WordPress, PHP, MySQL, and server-related problems.",
        "Assisted with DNS setup, website migrations, and email configurations.",
        "Documented issues to improve team efficiency.",
        "Collaborated with teams to address technical challenges and ensure customer satisfaction."
      ]
    },
    {
      role: "Web Developer Intern",
      company: "Vitvara Technologies",
      duration: "01/2024 - 05/2024",
      location: "Mangalore, KA",
      points: [
        "Developed responsive web applications using HTML, CSS, JavaScript, and React.js.",
        "Implemented scalable API functionalities and optimized code performance.",
        "Streamlined software performance through debugging and testing."
      ]
    }
  ],
  education: [
    {
      degree: "Diploma: Full Stack Development",
      institution: "Karnataka (Govt) Polytechnic",
      location: "Mangalore, Karnataka",
      graduation: "05/2024"
    },
    {
      degree: "10th High School",
      institution: "Milagres High School",
      location: "Mangalore",
      graduation: "05/2018"
    }
  ],
  certifications: [
    "Project Management Course, 2024, CodeNinja (Completed)",
    "Java 11 Essentials, 2023, Infosys Springboard (Completed)"
  ],
  projects: [
    {
      name: "NotiKeep AI Hub",
      type: "AI Product",
      description: "AI-powered to-do list app with Notion-style UI and real-time stats.",
      tech: "React, PHP, MySQL, Chart.js",
      demoLink: "https://pdl-portfolio.vercel.app/"
    },
    {
      name: "Next.js AI Chatbot",
      type: "AI Product",
      description: "Modern AI chatbot with NLP backend and conversational UI.",
      tech: "Next.js, React, TypeScript, AI",
      demoLink: "https://pdl-portfolio.vercel.app/"
    }
  ]
};