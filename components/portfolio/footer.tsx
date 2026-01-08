"use client"

import { Mail, Github, Linkedin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/50 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="font-bold text-lg text-foreground mb-4">Suraj V.S</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              A passionate software engineer dedicated to building innovative and impactful digital solutions.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <button
                  onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                  className="hover:text-foreground transition-colors"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" })}
                  className="hover:text-foreground transition-colors"
                >
                  Skills
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  className="hover:text-foreground transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg text-foreground mb-4">Connect</h3>
            <div className="flex gap-4">
              <a
                href="https://github.com/Suraj200219"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-background transition-colors text-muted-foreground hover:text-foreground"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/surajvs2002"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-background transition-colors text-muted-foreground hover:text-foreground"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:sooraj1922@gmail.com"
                className="p-2 rounded-lg hover:bg-background transition-colors text-muted-foreground hover:text-foreground"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; 2026 Suraj V.S. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
