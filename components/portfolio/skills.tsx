"use client"

import { useState } from "react"
import { X } from "lucide-react"

interface SkillCategory {
  name: string
  items: string[]
  cover: string
}

const skillCategories: SkillCategory[] = [
  {
    name: "Programming Languages",
    items: ["Python", "C", "C#", "Java", "PHP", "SQL", "Linux", "HTML", "CSS", "Bash/PowerShell"],
    cover: "/programming-languages-code.jpg",
  },
  {
    name: "Web Technologies / Framework",
    items: [
      "React.js",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Django",
      "REST API",
      "Bootstrap",
      "Figma",
      "WordPress",
      "UI/UX Fundamentals",
      "OOPS Concepts",
      "ASP.NET MVC",
      ".NET Framework",
    ],
    cover: "/web-development-framework.jpg",
  },
  {
    name: "Databases",
    items: ["MongoDB", "MySQL", "SQL Server"],
    cover: "/database-management.jpg",
  },
  {
    name: "Tools and IDEs",
    items: [
      "Visual Studio Code",
      "Git & GitHub",
      "Postman",
      "JIRA",
      "Canva",
      "Nagios",
      "Grafana",
      "Azure Monitor",
      "MS Word",
      "MS Excel",
      "MS PowerPoint",
    ],
    cover: "/development-tools.jpg",
  },
  {
    name: "Cloud",
    items: ["Cloud Basics – Azure", "AWS"],
    cover: "/cloud-computing.jpg",
  },
  {
    name: "Methodologies",
    items: ["Agile", "Waterfall", "SDLC", "STLC", "Test Case Writing"],
    cover: "/agile-methodology.jpg",
  },
]

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const currentCategory = skillCategories.find((cat) => cat.name === selectedCategory)

  return (
    <section id="skills" className="px-4 py-16 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">Skills</h2>

      {!selectedCategory ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillCategories.map((category) => (
            <button
              key={category.name}
              onClick={() => setSelectedCategory(category.name)}
              className="group cursor-pointer overflow-hidden rounded-xl border border-border transition-all hover:border-accent"
            >
              <div className="relative aspect-video overflow-hidden bg-card">
                <img
                  src={category.cover || "/placeholder.svg"}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <h3 className="text-lg font-semibold text-white group-hover:text-accent transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-200 mt-1">{category.items.length} items</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div>
          <button
            onClick={() => setSelectedCategory(null)}
            className="flex items-center gap-2 mb-8 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={20} />
            Back to Skills
          </button>

          <h3 className="text-2xl font-bold text-foreground mb-8">{currentCategory?.name}</h3>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {currentCategory?.items.map((item) => (
              <div
                key={item}
                className="p-4 rounded-lg bg-card border border-border hover:border-accent hover:bg-accent/10 transition-all text-center"
              >
                <p className="text-foreground font-medium text-sm">{item}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
