"use client"

import { useState } from "react"
import Header from "@/components/portfolio/header"
import Hero from "@/components/portfolio/hero"
import Projects from "@/components/portfolio/projects"
import Skills from "@/components/portfolio/skills"
import About from "@/components/portfolio/about"
import Contact from "@/components/portfolio/contact"
import Footer from "@/components/portfolio/footer"

const projects = [
  {
    id: 1,
    title: "Automatic GPS Toll Collection System",
    description: "A smart toll collection system with GPS integration and Android mobile app",
    fullDescription: `A smart toll collection system integrated with an Android application that automatically detects toll gates using GPS and processes toll payments. Includes vehicle tracking, speed monitoring, and trip history.`,
    details: {
      languages: ["Python", "JavaScript"],
      frontend: ["HTML", "CSS"],
      mobile: ["Android (Java)"],
      database: ["SQL"],
      technologies: ["GPS Integration", "Speed Governor System"],
    },
    image: "/gps-toll-collection-system.jpg",
    tech: ["Python", "Android", "SQL", "JavaScript"],
  },
  {
    id: 2,
    title: "Vehicle Rental Website",
    description: "Full-stack vehicle rental platform enabling users to browse and book vehicles online",
    fullDescription:
      "A comprehensive vehicle rental platform that allows users to browse available vehicles, check pricing, and make bookings seamlessly.",
    details: {
      languages: ["JavaScript"],
      frontend: ["React.js", "HTML", "CSS"],
      backend: ["Node.js", "Express.js"],
      database: ["MongoDB"],
    },
    image: "/vehicle-rental-website.jpg",
    tech: ["React.js", "Node.js", "MongoDB"],
  },
  {
    id: 3,
    title: "Shopping Hub",
    description: "A full-stack e-commerce platform for multiple shop owners",
    fullDescription: `A full-stack e-commerce platform that allows multiple shop owners to register, upload products, manage orders, and sell online through a centralized system.`,
    details: {
      languages: ["Python", "JavaScript"],
      frontend: ["React.js", "HTML", "CSS"],
      backend: ["Node.js", "Express.js"],
      database: ["MongoDB"],
    },
    image: "/e-commerce-platform-shopping-hub.jpg",
    tech: ["React.js", "Node.js", "MongoDB", "Express.js"],
  },
  {
    id: 4,
    title: "Job Portal System",
    description: "A web-based job portal connecting job seekers and recruiters",
    fullDescription: `Developed a full-stack web-based Job Portal System that connects job seekers and recruiters through a centralized online platform. The system enables recruiters to post job openings and manage applications, while job seekers can register, upload resumes, search for jobs, and track application status. An admin panel is included for monitoring users and job activities.`,
    details: {
      languages: ["PHP", "JavaScript"],
      frontend: ["HTML", "CSS"],
      backend: ["PHP"],
      database: ["MySQL"],
    },
    image: "/job-portal-website.jpg",
    tech: ["PHP", "MySQL", "JavaScript"],
  },
]

export default function Home() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Projects projects={projects} hoveredId={hoveredId} setHoveredId={setHoveredId} />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
