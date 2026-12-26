/*
 * Update this file before publishing. Only use information you want public.
 * Empty contact and project links are intentionally not shown.
 */
window.PORTFOLIO = {
  name: "Aryan Srivastava",
  email: "aryan14052004@gmail.com",
  linkedin: "https://www.linkedin.com/in/aryan-shrivastava3114/",
  github: "https://github.com/Aryan3114",
  resumePdf: "", // optional: save your actual resume as assets/resume.pdf, then use "assets/resume.pdf"
  skills: [
    { icon: "⌘", title: "Languages", items: ["Java", "JavaScript", "Python (basic)", "SQL", "HTML5", "CSS3"] },
    { icon: "◫", title: "Frontend", items: ["React", "Vite", "Tailwind CSS", "Responsive design", "Context API"] },
    { icon: "⌁", title: "Backend & Data", items: ["Node.js", "Express", "REST APIs", "MySQL", "LocalStorage"] },
    { icon: "✳", title: "AI & Data Science", items: ["Machine learning", "Deep learning", "NVIDIA NeMo", "Speaker diarization", "NLP fundamentals"] },
    { icon: "◇", title: "Core CS", items: ["DSA", "OOP", "DBMS", "Computer networks", "Operating systems"] },
    { icon: "⚙", title: "Tools & Platforms", items: ["Git & GitHub", "VS Code", "Kaggle", "Google Colab"] }
  ],
  projects: [
    {
      id: "resume", title: "AI Resume Builder", category: ["Web", "AI"], status: "Frontend prototype",
      summary: "A responsive résumé-building interface with live preview and PDF export.",
      tech: ["React", "Vite", "CSS"],
      detail: "Designed a résumé editor to make creating a structured résumé easier. The frontend supports editing sections, previewing changes and exporting the result. The title reflects the AI-assisted concept; the current prototype is focused on the editor experience.",
      highlights: ["Live editing and preview", "Structured sections for skills, education, experience and projects", "PDF export and responsive design"], live: "", source: ""
    },
    {
      id: "diarization", title: "Speaker Diarization", category: ["AI"], status: "DRDO internship",
      summary: "An exploratory speech-processing workflow for identifying who spoke when.",
      tech: ["Python", "NVIDIA NeMo", "TitaNet", "MSDD"],
      detail: "Worked on the data preparation and experimentation stages of speaker diarization with AMI and VoxConverse audio. Explored NeMo components and basic fine-tuning. The training process was not fully completed because of computing and time constraints.",
      highlights: ["16 kHz mono audio preparation", "RTTM labels and manifest generation", "Exploratory training with Kaggle and Colab"], live: "", source: ""
    },
    {
      id: "employee", title: "Employee Management System", category: ["Web"], status: "Personal project",
      summary: "A React interface for managing employees and admin-assigned tasks.",
      tech: ["React", "Tailwind CSS", "Context API", "LocalStorage"],
      detail: "An employee management prototype demonstrating component composition, role-oriented interfaces, shared state and browser-based persistence.",
      highlights: ["Admin and employee interfaces", "Task-oriented UI", "Context API and LocalStorage"], live: "", source: ""
    },
    {
      id: "pdf", title: "PDF Merger", category: ["Web", "Backend"], status: "Personal project",
      summary: "A simple server-side utility for uploading and merging PDF documents.",
      tech: ["Node.js", "Express", "Multer", "pdf-merger-js"],
      detail: "Created a document-processing project that accepts PDF uploads and combines them through a Node.js backend. It provided hands-on practice with Express routes, file handling and integration of PDF libraries.",
      highlights: ["File upload using Multer", "Express-based routing", "PDF processing with pdf-merger-js"], live: "", source: ""
    },
    {
      id: "interview", title: "AI Interview Analyzer", category: ["AI", "Web"], status: "Planned prototype",
      summary: "A concept for resume-based mock interviews, feedback and scoring.",
      tech: ["AI concept", "React", "REST API design"],
      detail: "A planned project for generating relevant interview questions from candidate résumés and presenting structured assessment feedback. Initial workflow and endpoint ideas were drafted; a completed application is not claimed.",
      highlights: ["Résumé-driven question concept", "Structured feedback concept", "Drafted workflow and API design"], live: "", source: ""
    },
    {
      id: "travel", title: "QR Code Utility", category: ["Web"], status: "Personal project",
      summary: "An exploration of QR-code functionality using ZXing.",
      tech: ["ZXing", "QR codes"],
      detail: "A technical project exploring QR code functionality and how encoded information can be represented in a compact, shareable format.",
      highlights: ["QR code workflow", "Practice integrating ZXing"], live: "", source: ""
    }
  ]
};
