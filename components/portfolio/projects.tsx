"use client"

import { useRef, useState } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

interface ProjectDetails {
  languages?: string[]
  frontend?: string[]
  backend?: string[]
  mobile?: string[]
  database?: string[]
  technologies?: string[]
}

interface Project {
  id: number
  title: string
  description: string
  fullDescription: string
  details: ProjectDetails
  image: string
  tech: string[]
}

interface ProjectsProps {
  projects: Project[]
  hoveredId: number | null
  setHoveredId: (id: number | null) => void
}

export default function Projects({ projects, hoveredId, setHoveredId }: ProjectsProps) {
  const scrollContainer = useRef<HTMLDivElement>(null)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollContainer.current) {
      const scrollAmount = 400
      scrollContainer.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <section id="projects" className="space-y-6 px-4 py-16 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Projects</h2>
        <div className="flex gap-2">
          <button
            onClick={() => scroll("left")}
            className="p-2 rounded-lg border border-border hover:bg-card transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2 rounded-lg border border-border hover:bg-card transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div ref={scrollContainer} className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory">
        {projects.map((project) => (
          <div
            key={project.id}
            onMouseEnter={() => setHoveredId(project.id)}
            onMouseLeave={() => setHoveredId(null)}
            className="flex-shrink-0 w-80 cursor-pointer group"
          >
            <button
              onClick={() => setSelectedProject(project)}
              className="relative aspect-video rounded-lg overflow-hidden border border-border bg-card transition-transform duration-300 hover:scale-105 w-full"
            >
              <img
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                className="w-full h-full object-cover transition-opacity duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-sm text-gray-200 mb-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  {project.description}
                </p>
                {project.tech.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span key={tech} className="text-xs px-2 py-1 rounded bg-accent/80 text-accent-foreground">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </button>
          </div>
        ))}
      </div>

      {selectedProject && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-card border-b border-border flex items-center justify-between p-6">
              <h2 className="text-2xl font-bold text-foreground">{selectedProject.title}</h2>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 hover:bg-secondary rounded-lg transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <img
                src={selectedProject.image || "/placeholder.svg"}
                alt={selectedProject.title}
                className="w-full aspect-video object-cover rounded-lg"
              />

              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">Description</h3>
                <p className="text-muted-foreground leading-relaxed">{selectedProject.fullDescription}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Languages & Technologies Used</h3>
                <div className="space-y-3">
                  {selectedProject.details.languages && selectedProject.details.languages.length > 0 && (
                    <div>
                      <p className="text-sm font-medium text-accent mb-2">Programming Languages</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.details.languages.map((lang) => (
                          <span key={lang} className="px-3 py-1 rounded-full bg-secondary text-foreground text-sm">
                            {lang}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedProject.details.frontend && selectedProject.details.frontend.length > 0 && (
                    <div>
                      <p className="text-sm font-medium text-accent mb-2">Frontend</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.details.frontend.map((tech) => (
                          <span key={tech} className="px-3 py-1 rounded-full bg-secondary text-foreground text-sm">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedProject.details.backend && selectedProject.details.backend.length > 0 && (
                    <div>
                      <p className="text-sm font-medium text-accent mb-2">Backend</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.details.backend.map((tech) => (
                          <span key={tech} className="px-3 py-1 rounded-full bg-secondary text-foreground text-sm">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedProject.details.mobile && selectedProject.details.mobile.length > 0 && (
                    <div>
                      <p className="text-sm font-medium text-accent mb-2">Mobile</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.details.mobile.map((tech) => (
                          <span key={tech} className="px-3 py-1 rounded-full bg-secondary text-foreground text-sm">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedProject.details.database && selectedProject.details.database.length > 0 && (
                    <div>
                      <p className="text-sm font-medium text-accent mb-2">Database</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.details.database.map((tech) => (
                          <span key={tech} className="px-3 py-1 rounded-full bg-secondary text-foreground text-sm">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedProject.details.technologies && selectedProject.details.technologies.length > 0 && (
                    <div>
                      <p className="text-sm font-medium text-accent mb-2">Technologies</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.details.technologies.map((tech) => (
                          <span key={tech} className="px-3 py-1 rounded-full bg-secondary text-foreground text-sm">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                className="w-full px-6 py-3 rounded-lg bg-accent text-accent-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
