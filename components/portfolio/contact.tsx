"use client"

import type React from "react"
import { Mail, Phone, MapPin, Github, Linkedin, Loader } from "lucide-react"
import { useState } from "react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ type: "success" | "error"; message: string } | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setSubmitStatus(null)

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitStatus({
          type: "success",
          message: "Message sent successfully! I'll get back to you soon.",
        })
        setFormData({ name: "", email: "", message: "" })
      } else {
        setSubmitStatus({
          type: "error",
          message: "Failed to send message. Please try again.",
        })
      }
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message: "An error occurred. Please try again later.",
      })
      console.error("Submit error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="contact" className="px-4 py-16 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">Contact</h2>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-6">Get in Touch</h3>
            <p className="text-muted-foreground mb-8">
              I would love to hear from you. Whether you have a project in mind or just want to connect, feel free to
              reach out!
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Mail size={24} className="text-accent flex-shrink-0" />
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <a
                  href="mailto:sooraj1922@gmail.com"
                  className="text-foreground font-semibold hover:text-accent transition-colors"
                >
                  sooraj1922@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Phone size={24} className="text-accent flex-shrink-0" />
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <a
                  href="tel:+917510343985"
                  className="text-foreground font-semibold hover:text-accent transition-colors"
                >
                  +91 7510343985
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <MapPin size={24} className="text-accent flex-shrink-0" />
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="text-foreground font-semibold">Idukki, Kerala</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <a
              href="https://github.com/Suraj200219"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-card border border-border hover:border-accent hover:bg-accent/10 transition-colors"
            >
              <Github size={24} className="text-foreground" />
            </a>
            <a
              href="https://www.linkedin.com/in/surajvs2002"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-card border border-border hover:border-accent hover:bg-accent/10 transition-colors"
            >
              <Linkedin size={24} className="text-foreground" />
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-lg bg-card border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-lg bg-card border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors"
              placeholder="your.email@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-4 py-2 rounded-lg bg-card border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors resize-none"
              placeholder="Your message..."
            />
          </div>

          {submitStatus && (
            <div
              className={`p-4 rounded-lg ${
                submitStatus.type === "success"
                  ? "bg-green-500/10 border border-green-500/20 text-green-400"
                  : "bg-red-500/10 border border-red-500/20 text-red-400"
              }`}
            >
              {submitStatus.message}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full px-6 py-3 rounded-lg bg-accent text-accent-foreground font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader size={20} className="animate-spin" />
                Sending...
              </>
            ) : (
              "Send Message"
            )}
          </button>
        </form>
      </div>
    </section>
  )
}
