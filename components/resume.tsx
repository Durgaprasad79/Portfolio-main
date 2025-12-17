 'use client';

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SparklesCore } from "@/components/ui/shadcn-io/sparkles";
import {Particles} from "../components/ui/shadcn-io/particles";

// Actual details extracted from user's resume
const details = {
  name: "Durgaprasad Nanepalli",
  title: "AI & ML Undergraduate | Front-End Enthusiast",
  phone: "+91-8520912757",
  email: "durgaprasadnanepalli9@gmail.com",
  oldSite: "https://ai-resume-builder-brown-six.vercel.app", // Using AI Resume Builder as portfolio site
  linkedin: "https://in.linkedin.com/in/durgaprasad-nanepalli-769880289",
  avatar: "https://via.placeholder.com/150?text=DN", // Placeholder avatar since no image found
};

const summary = `Final-year B.Tech student with a strong foundation in full-stack development and machine learning. Passionate about building scalable, AI-powered solutions and eager to apply technical expertise in real-world projects, while continuously learning emerging technologies, contributing to collaborative teams, and delivering innovative, user-focused applications.`;

const skills = [
  "C", "Python", "JavaScript", "HTML+CSS",
  "C++ STL", "Python Libraries", "React.js",
  "Node.js", "VS Code", "Git", "GitHub",
  "MongoDB", "MySQL"
];

const experience = [
  {
    title: "AI-ML-DS Internship",
    company: "APSCHE-IIDT (Online)",
    duration: "May – July 2023",
    details: [
      "In-depth understanding of AWS cloud computing services, including EC2, S3, RDS, Lambda, IAM, VPC, and more.",
      "Proficient in designing, deploying, and managing fault-tolerant, highly available, and scalable AWS solutions.",
      "Strong knowledge of architectural best practices, such as AWS Well-Architected Framework, security, performance, and cost optimization.",
      "Hands-on experience in cloud infrastructure provisioning, monitoring, and automation using AWS Management Console and AWS CLI."
    ]
  }
];

const projects = [
  {
    title: "ONLINE FOOD ORDER PREDICTION",
    details: [
      "A website-based authentication system, implemented using a Chrome Extension.",
      "Facilitating users’ logins to websites without having to remember their credentials.",
      "Used Live detection techniques to create high-order security.",
      "Technology Used: Python, React.js, Bootstrap.",
      "GitHub Repo" // Add actual link if available
    ]
  },

  {
    title: "AI RESUME BUILDER",
    details: [
      "Built a web app that helps users generate ATS-friendly resumes using AI, with structured sections and clean formatting.",
      "Supports editing, previewing, and exporting resumes quickly for different job roles.",
      "Technology Used: React.js, Next.js, Tailwind CSS, Vercel.",
      "Live Demo: https://ai-resume-builder-brown-six.vercel.app"
    ]
  }
];

const education = [
  {
    degree: "Bachelor of Technology in Computer Science and Engineering (AIML)",
    institution: "Dhanekula Institute of Engineering and Technology, Vijayawada",
    duration: "2022 – 2026",
    score: "CGPA: 7.34"
  },
  {
    degree: "Intermediate (MPC)",
    institution: "PB Siddhartha Jr College of Arts and Science",
    duration: "2020 – 2022",
    score: "Percentage: 55%"
  },
  {
    degree: "Secondary School (SSC)",
    institution: "ZP High School, Nidamanuru, Vijayawada",
    duration: "2019 – 2020",
    score: "Percentage: 76%"
  }
];

const certifications = [
  "Frameworks: React.js",
  "Relevant Coursework: Data Structures & Algorithms, Operating Systems, Object-Oriented Programming, Database Management System, Software Engineering",
  "Areas of Interest: Web Design and Development, Cloud Security",
  "Soft Skills: Problem Solving, Self-learning, Presentation, Adaptability"
];

const styles = [
  {
    name: "Classic",
    container: "bg-white shadow-lg rounded-lg overflow-hidden",
    header: "bg-indigo-600 text-white p-6 sm:p-8 flex flex-row items-center justify-between",
    avatar: "w-32 h-32 rounded-full border-4 border-white shadow",
    section: "p-6 sm:p-8 space-y-8",
    title: "text-3xl sm:text-4xl font-bold",
    subtitle: "mt-2 sm:mt-4 text-lg sm:text-xl",
    avatarPosition: "left",
  },
  {
    name: "Modern",
    container: "bg-gradient-to-br from-blue-100 to-indigo-200 shadow-xl rounded-xl overflow-hidden",
    header: "bg-white text-indigo-700 p-6 sm:p-8 flex flex-row items-center justify-between",
    avatar: "w-32 h-32 rounded-full border-4 border-indigo-600 shadow",
    section: "p-6 sm:p-8 space-y-8",
    title: "text-4xl font-extrabold text-indigo-700",
    subtitle: "mt-2 sm:mt-4 text-xl text-indigo-500",
    avatarPosition: "right",
  },
  {
    name: "Minimal",
    container: "bg-gray-50 border border-gray-200 rounded-lg shadow-sm overflow-hidden",
    header: "bg-gray-100 text-gray-800 p-6 sm:p-8 flex flex-col items-center",
    avatar: "w-40 h-40 rounded-full mb-2 border-2 border-gray-300",
    section: "p-6 sm:p-8 space-y-8",
    title: "text-2xl font-semibold text-gray-900",
    subtitle: "mt-2 sm:mt-4 text-base text-gray-600",
    avatarPosition: "top",
  },
];

export default function Resume() {
  const [styleIndex, setStyleIndex] = useState(0);
  const handleNextStyle = () => setStyleIndex((prev) => (prev + 1) % styles.length);
  const style = styles[styleIndex];

  return (
    <div>
      <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-transparent text-gray-800 font-sans leading-relaxed overflow-hidden">
        <Particles
          className="absolute inset-0 pointer-events-none z-0"
          quantity={100}
          ease={80}
          staticity={50}
          color="#803ae0"
          size={2.0}
        />
        <div className="container mx-auto p-lg sm:p-8 bg-transparent">
          <AnimatePresence mode="wait">
            <motion.div
              key={style.name}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.5 }}
              className={style.container}
            >
              {/* Header */}
              <div className={style.header}>
                {style.avatarPosition === "left" && (
                  <>
                    {details.avatar && <img src={details.avatar} alt="Avatar" className={style.avatar} />}
                    <div className="flex flex-col items-start ml-8 flex-1">
                      <h1 className={style.title}>{details.name}</h1>
                      <p className={style.subtitle}>{details.title}</p>
                      <div className="mt-4 flex flex-wrap text-sm sm:text-base space-x-4">
                        <a href={`tel:${details.phone}`} className="flex items-center">📞 {details.phone}</a>
                        <a href={`mailto:${details.email}`} className="flex items-center">📧 {details.email}</a>
                        {details.oldSite && <a href={details.oldSite} className="flex items-center">🌐 Portfolio</a>}
                        <a href={details.linkedin} className="flex items-center">🌐 LinkedIn</a>
                      </div>
                    </div>
                  </>
                )}
                {style.avatarPosition === "right" && (
                  <>
                    <div className="flex flex-col items-start mr-8 flex-1">
                      <h1 className={style.title}>{details.name}</h1>
                      <p className={style.subtitle}>{details.title}</p>
                      <div className="mt-4 flex flex-wrap text-sm sm:text-base space-x-4">
                        <a href={`tel:${details.phone}`} className="flex items-center">📞 {details.phone}</a>
                        <a href={`mailto:${details.email}`} className="flex items-center">📧 {details.email}</a>
                        {details.oldSite && <a href={details.oldSite} className="flex items-center">🌐 Portfolio</a>}
                        <a href={details.linkedin} className="flex items-center">🌐 LinkedIn</a>
                      </div>
                    </div>
                    {details.avatar && <img src={details.avatar} alt="Avatar" className={style.avatar} />}
                  </>
                )}
                {style.avatarPosition === "top" && (
                  <>
                    {details.avatar && <img src={details.avatar} alt="Avatar" className={style.avatar} />}
                    <h1 className={style.title}>{details.name}</h1>
                    <p className={style.subtitle}>{details.title}</p>
                  </>
                )}
              </div>

              {/* Content */}
              <div className={style.section}>
                <section>
                  <h2 className="text-2xl font-semibold border-b border-gray-200 pb-2">Summary</h2>
                  <p className="mt-4">{summary}</p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold border-b border-gray-200 pb-2">Skills</h2>
                  <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {skills.map((skill, i) => (
                      <span key={i} className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded">{skill}</span>
                    ))}
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold border-b border-gray-200 pb-2">Projects</h2>
                  {projects.map((proj, i) => (
                    <div key={i} className="mt-4">
                      <h3 className="text-xl font-semibold">{proj.title}</h3>
                      <ul className="mt-2 list-disc list-inside">
                        {proj.details.map((d, idx) => <li key={idx}>{d}</li>)}
                      </ul>
                    </div>
                  ))}
                </section>

                <section>
                  <h2 className="text-2xl font-semibold border-b border-gray-200 pb-2">Experience</h2>
                  {experience.map((exp, i) => (
                    <div key={i} className="mt-4">
                      <h3 className="text-xl font-semibold">{exp.title}</h3>
                      <p className="text-sm text-gray-600">{exp.company} • {exp.duration}</p>
                      <ul className="mt-2 list-disc list-inside">
                        {exp.details.map((d, idx) => <li key={idx}>{d}</li>)}
                      </ul>
                    </div>
                  ))}
                </section>

                <section>
                  <h2 className="text-2xl font-semibold border-b border-gray-200 pb-2">Education</h2>
                  {education.map((edu, i) => (
                    <div key={i} className="mt-4">
                      <h3 className="text-xl font-semibold">{edu.degree}</h3>
                      <p className="text-sm text-gray-600">{edu.institution} • {edu.duration}</p>
                      <p>{edu.score}</p>
                    </div>
                  ))}
                </section>

                <section>
                  <h2 className="text-2xl font-semibold border-b border-gray-200 pb-2">Certifications / Tools</h2>
                  <ul className="mt-4 list-disc list-inside">
                    {certifications.map((cert, i) => <li key={i}>{cert}</li>)}
                  </ul>
                </section>
              </div>

              {/* Switch Button */}
              <div className="flex justify-center py-6">
                <button
                  onClick={handleNextStyle}
                  className="px-6 py-2 bg-indigo-600 text-white rounded-full shadow hover:bg-indigo-700 transition"
                >
                  Switch to {styles[(styleIndex + 1) % styles.length].name} Style
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <Particles
        className="absolute inset-0 pointer-events-none"
        quantity={100}
        ease={80}
        staticity={50}
        color="#803ae0"
        size={2.0}
      />
    </div>
  );
}