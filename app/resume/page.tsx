"use client"

import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function ResumePage() {
  const [loading, setLoading] = useState(true)

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-foreground hover:text-muted-foreground transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Portfolio
          </Link>
          <h1 className="text-2xl font-bold text-foreground">My Resume</h1>
          <div className="w-24" />
        </div>
      </header>

      {/* PDF Viewer */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="w-full bg-card rounded-lg overflow-hidden shadow-lg">
          {loading && (
            <div className="w-full h-screen flex items-center justify-center bg-muted">
              <p className="text-muted-foreground">Loading resume...</p>
            </div>
          )}
          <iframe
            src="/Suraj.V.S.pdf#toolbar=1"
            className="w-full h-screen border-none"
            onLoad={() => setLoading(false)}
            title="Suraj V.S Resume"
          />
        </div>

        {/* Download Button */}
        <div className="mt-6 flex justify-center">
          <a
            href="/Suraj.V.S.pdf"
            download="Suraj.V.S.pdf"
            className="px-6 py-3 bg-foreground text-background rounded-lg hover:bg-muted-foreground transition-colors font-semibold"
          >
            Download Resume
          </a>
        </div>
      </main>
    </div>
  )
}
