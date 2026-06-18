import { useNavigate } from "react-router";
import Header from "./components/Header";
import Section from "./components/Section";
import Card from "./components/Card";
import Badge from "./components/Badge";

const CVPage = () => {
  const navigate = useNavigate();

  const handlePrint = () => {
    window.print();
  };

  const experienceData = [
    {
      title: "Software Engineer Intern",
      subtitle: "Diskominfo Kota Semarang",
      duration: "Jul 2024 – Aug 2024",
      location: "Semarang, Indonesia",
      bullets: [
        "Designed and developed a full-stack web application, handling both frontend and backend components to support internal government systems.",
        "Built responsive and user-friendly frontend interfaces, and integrated backend APIs for data-driven features.",
        "Developed and integrated an AI-powered pothole detection system using YOLOv8, enabling automated analysis of road condition images.",
        "Successfully delivered an end-to-end system combining web application and computer vision, improving road damage monitoring efficiency and supporting more accurate reporting workflows."
      ],
      tags: ["JavaScript", "React", "Next.js", "Tailwind CSS", "REST API", "Git", "Python", "YOLOv8", "OpenCV"]
    },
    {
      title: "Laboratory Teaching Assistant (Mobile Application Development)",
      subtitle: "Diponegoro University",
      duration: "Aug 2025 – Nov 2025",
      location: "Semarang, Indonesia",
      bullets: [
        "Assisted in laboratory sessions for mobile application development, focusing on backend integration and RESTful services.",
        "Guided students in designing and implementing REST APIs using Express.js, including routing, middleware, and authentication flows.",
        "Supported students in integrating Supabase for database management, authentication, and backend-as-a-service usage in mobile applications.",
        "Mentored 30+ students per class in building functional mobile backends, resulting in successful completion of REST API–based final projects."
      ],
      tags: ["JavaScript", "Node.js", "Express.js", "Supabase", "REST API", "Git"]
    },
    {
      title: "Machine Learning Cohort (MBKM Program)",
      subtitle: "Bangkit Academy 2024",
      duration: "Sept 2024 – Dec 2024",
      location: "Remote",
      bullets: [
        "Developed and trained machine learning models using TensorFlow, covering data preprocessing, model training, evaluation, and optimization.",
        "Collaborated in a multidisciplinary capstone team to integrate machine learning models into an Android application, bridging AI with mobile development.",
        "Successfully completed a capstone project integrating TensorFlow-based models into a production-ready Android app, contributing to an end-to-end AI implementation from model development to application deployment."
      ],
      tags: ["Python", "TensorFlow", "Machine Learning", "Node.js", "Android", "Git"]
    }
  ];

  const organizationData = [
    {
      title: "Computer Vision Engineer (Staff)",
      subtitle: "Aterkia Roboboat UNDIP",
      duration: "Nov 2023 – Dec 2025",
      location: "Semarang, Indonesia",
      bullets: [
        "Developed and maintained computer vision components for Autonomous Surface Vehicle (ASV) systems, focusing on visual monitoring and perception.",
        "Implemented object detection models using YOLO and OpenCV to support route tracking and environmental awareness.",
        "Collaborated with multidisciplinary teams (control, hardware, and software) to integrate vision outputs into ASV systems.",
        "Designed a real-time monitoring system using Next.js and Firebase, enabling live visualization of ASV telemetry and detection results through real-time data synchronization over HTTPS.",
        "Contributed to competition-ready ASV development, supporting achievements including 1st Place Fun Race KKI (Kontes Kapal Indonesia) 2025 and 2nd Runner-Up KKI 2025 (ASV Category)."
      ],
      tags: ["Next.js", "Firebase", "YOLO", "OpenCV", "Real-time Telemetry"]
    },
    {
      title: "Vice Head of Software Division",
      subtitle: "Computer Engineering Research Club (Diponegoro University)",
      duration: "Oct 2024 – Dec 2025",
      location: "Semarang, Indonesia",
      bullets: [
        "Led and coordinated software-related projects, overseeing task planning and technical direction.",
        "Mentored members in backend development and software engineering fundamentals, including API concepts.",
        "Supported research and competition preparation through software solutions and technical guidance.",
        "Mentored 15+ active members and managed multiple internal projects, improving delivery quality and team readiness for competitions."
      ],
      tags: ["Node.js", "Express.js", "JavaScript", "Git"]
    }
  ];

  const awards = [
    "1st Place – Fun Race, Indonesia Ship Contest (KKI) | 2025",
    "Honorable Mention 2 – ASV (Autonomous Surface Vehicles) KKI | 2025",
    "Finalist – Web Design Competition (Techomfest) | 2024",
    "Top 16 Finalist KKI | 2024",
    "Awardee – PPK Ormawa Funding, Digital Waste Bank Initiative | 2024",
    "3rd Place – UI/UX Competition, Nourish+ Health App | 2023",
    "Top 5 – Web Design Competition (Techomfest) | 2023"
  ];

  const certifications = [
    "Machine Learning Cohort (MBKM Program) – Bangkit Academy 2024 | 2024",
    "Machine Learning Specialization – DeepLearning.AI & Stanford University | 2024",
    "DeepLearning.AI TensorFlow Developer Specialization – DeepLearning.AI | 2024"
  ];

  const skills = {
    hard: [
      "JavaScript/TypeScript", "React", "Next.js", "Node.js", "Express.js", 
      "REST API", "PostgreSQL", "Firebase", "Supabase", "Python", "YOLOv8", "OpenCV"
    ],
    soft: ["Problem Solving", "Team Collaboration", "Communication"],
    languages: ["Indonesian (Native)", "English (Conversational)"]
  };

  return (
    <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-10 bg-white dark:bg-[#16171d] text-gray-800 dark:text-zinc-300 transition-colors duration-300">
      
      {/* Action Navigation Bar */}
      <div className="flex justify-between items-center mb-8 pb-4 border-b border-[var(--border)] no-print">
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg bg-gray-100 text-gray-700 dark:bg-zinc-800 dark:text-zinc-300 border border-gray-200 dark:border-zinc-700 hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </button>

        <button
          onClick={handlePrint}
          className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg bg-[var(--accent)] text-white hover:opacity-90 transition-opacity cursor-pointer shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          Print / Export PDF
        </button>
      </div>

      {/* Main CV Content */}
      <div className="space-y-6">
        
        {/* Header (Avatar & Contacts) */}
        <Header />

        {/* Professional Summary */}
        <Section
          title="Professional Summary"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          }
        >
          <p className="text-sm sm:text-base leading-relaxed text-gray-700 dark:text-zinc-300">
            Computer Engineering graduate with a primary focus on fullstack software engineering, experienced in 
            building scalable web applications and robust backend systems. Proficient in JavaScript/TypeScript, 
            React, Next.js, Go, Python, and modern databases, with hands-on experience in API integration, 
            authentication, and system design. Also possesses practical exposure to AI and computer vision, 
            including object detection and real-time processing, adding value to data-driven and intelligent application 
            development.
          </p>
        </Section>

        {/* Professional Experiences */}
        <Section
          title="Professional Experiences"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          }
        >
          <div className="space-y-4">
            {experienceData.map((item, idx) => (
              <Card
                key={idx}
                title={item.title}
                subtitle={item.subtitle}
                duration={item.duration}
                location={item.location}
                bullets={item.bullets}
                tags={item.tags}
              />
            ))}
          </div>
        </Section>

        {/* Organizational Experience */}
        <Section
          title="Organizational Experience"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          }
        >
          <div className="space-y-4">
            {organizationData.map((item, idx) => (
              <Card
                key={idx}
                title={item.title}
                subtitle={item.subtitle}
                duration={item.duration}
                location={item.location}
                bullets={item.bullets}
                tags={item.tags}
              />
            ))}
          </div>
        </Section>

        {/* Academic Background */}
        <Section
          title="Academic Background"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0v6" />
            </svg>
          }
        >
          <Card
            title="Computer Engineering"
            subtitle="Diponegoro University"
            duration="Aug 2022 – Apr 2026"
            location="Semarang, Jawa Tengah"
            bullets={[
              "Relevant Courses: Software Engineering (Requirements, Design, Testing), Database Systems (SQL, Relational Modelling, Normalization), Data Structures & Algorithms, Mobile Development, Artificial Intelligence."
            ]}
          />
        </Section>

        {/* Grid for Skills and Awards/Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          
          {/* Skills Column */}
          <Section
            title="Skills & Languages"
            icon={
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            }
          >
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Hard Skills</h4>
                <div className="flex flex-wrap gap-1.5">
                  {skills.hard.map((skill, idx) => (
                    <Badge key={idx} text={skill} variant="accent" />
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Soft Skills</h4>
                <div className="flex flex-wrap gap-1.5">
                  {skills.soft.map((skill, idx) => (
                    <Badge key={idx} text={skill} variant="neutral" />
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Languages</h4>
                <div className="flex flex-wrap gap-1.5">
                  {skills.languages.map((lang, idx) => (
                    <Badge key={idx} text={lang} variant="success" />
                  ))}
                </div>
              </div>
            </div>
          </Section>

          {/* Awards & Certifications Column */}
          <div className="space-y-6">
            
            {/* Awards */}
            <Section
              title="Awards"
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5a2 2 0 10-2 2h2zm0 0h4m-4 0H8m12 3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            >
              <ul className="space-y-2 text-sm text-gray-600 dark:text-zinc-400 list-none pl-0">
                {awards.map((award, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[var(--accent)] select-none">🏆</span>
                    <span>{award}</span>
                  </li>
                ))}
              </ul>
            </Section>

            {/* Certifications */}
            <Section
              title="Certifications"
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              }
            >
              <ul className="space-y-2 text-sm text-gray-600 dark:text-zinc-400 list-none pl-0">
                {certifications.map((cert, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[var(--accent)] select-none">📜</span>
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </Section>

          </div>

        </div>

      </div>
    </div>
  );
};

export default CVPage;
