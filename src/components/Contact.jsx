import { links } from '../data'

export default function Contact() {
  return (
    <section id="contact" className="section-wrapper text-center">
      <p className="section-label">Get in touch</p>
      <h2 className="section-title">Let's build something<br />together</h2>

      <div className="relative bg-bg-2 border border-white/7 rounded-2xl p-6 sm:p-10 overflow-hidden max-w-2xl mx-auto">
        <div className="absolute top-0 left-1/4 right-1/4 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, #7EE8A2, transparent)' }} />

        <p className="text-muted text-sm sm:text-[15px] leading-relaxed max-w-md mx-auto mb-6 sm:mb-8">
          Open to fullstack and frontend roles. I bring 3+ years of hands-on MERN stack
          experience and a strong eye for performance and UX.
        </p>

        {/* Email — full width on mobile */}
        <a href={`mailto:${links.email}`}
          className="btn-primary w-full sm:w-auto justify-center mb-3 text-xs sm:text-sm">
          {links.email} ↗
        </a>

        {/* Other links row */}
        <div className="flex flex-wrap gap-2 sm:gap-3 justify-center mb-3">
          <a href="/Resume_Nagraj_Vade.pdf" download="Resume_Nagraj_Vade.pdf"
            className="btn-outline group text-xs sm:text-sm flex-1 sm:flex-none justify-center">
            <svg className="w-3.5 h-3.5 text-accent" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
            </svg>
            Resume
          </a>
          <a href={links.portfolio} target="_blank" rel="noopener noreferrer"
            className="btn-outline text-xs sm:text-sm flex-1 sm:flex-none justify-center">Portfolio ↗</a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer"
            className="btn-outline text-xs sm:text-sm flex-1 sm:flex-none justify-center">LinkedIn ↗</a>
          <a href={links.github} target="_blank" rel="noopener noreferrer"
            className="btn-outline text-xs sm:text-sm flex-1 sm:flex-none justify-center">GitHub ↗</a>
        </div>

        <p className="text-muted text-xs sm:text-sm mt-4">📞 {links.phone} · Mumbai, India</p>
      </div>
    </section>
  )
}
