export default function About() {
  return (
    <section id="about" className="px-4 py-16 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">About Me</h2>

      <div className="space-y-6 text-muted-foreground leading-relaxed">
        <p>
          I am a motivated and detail-oriented MCA postgraduate with a passion for software development and IT
          solutions. With a strong foundation in computer science and hands-on experience building full-stack
          applications, I am eager to apply my academic knowledge and project experience in real-world environments.
        </p>

        <p>
          My journey in technology has been driven by a desire to create innovative and impactful solutions. I have
          developed expertise in multiple programming languages, web technologies, and frameworks, with a focus on
          building scalable and user-friendly applications.
        </p>

        <div className="pt-6 border-t border-border">
          <h3 className="text-xl font-bold text-foreground mb-6">Education</h3>
          <div className="space-y-6">
            <div>
              <p className="font-semibold text-foreground text-lg">Master of Computer Applications (MCA)</p>
              <p className="text-sm text-muted-foreground mt-1">Mahatma Gandhi University, Kottayam</p>
              <p className="text-sm text-muted-foreground">Nirmala College, Muvattupuzha</p>
              <p className="text-sm text-accent font-medium mt-2">2023 – 2025</p>
            </div>

            <div>
              <p className="font-semibold text-foreground text-lg">Bachelor of Computer Applications (BCA)</p>
              <p className="text-sm text-muted-foreground mt-1">Mahatma Gandhi University, Kottayam</p>
              <p className="text-sm text-muted-foreground">Sanjo College, Mullakanam</p>
              <p className="text-sm text-accent font-medium mt-2">2020 – 2023</p>
            </div>

            <div>
              <p className="font-semibold text-foreground text-lg">Higher Secondary Education</p>
              <p className="text-sm text-muted-foreground mt-1">G.V.H.S.S Kunchithanni</p>
              <p className="text-sm text-accent font-medium mt-2">2018 – 2020</p>
            </div>

            <div>
              <p className="font-semibold text-foreground text-lg">Secondary School (Class X)</p>
              <p className="text-sm text-muted-foreground mt-1">G.V.H.S.S Kunchithanni</p>
              <p className="text-sm text-accent font-medium mt-2">2018</p>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-border">
          <h3 className="text-xl font-bold text-foreground mb-4">Contact Information</h3>
          <div className="space-y-2">
            <p>
              <span className="text-foreground">Email:</span> sooraj1922@gmail.com
            </p>
            <p>
              <span className="text-foreground">Phone:</span> +91 7510343985
            </p>
            <p>
              <span className="text-foreground">Location:</span> Idukki, Kerala
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
