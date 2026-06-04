import { links } from '../data'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center overflow-hidden px-4 sm:px-6 pt-16 sm:pt-20">

      {/* Grid bg */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        maskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 80%)',
      }} />
      <div className="absolute pointer-events-none" style={{
        top: '20%', left: '-10%', width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(126,232,162,0.07) 0%, transparent 65%)',
      }} />

      <div className="max-w-5xl mx-auto w-full relative z-10">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/25 rounded-full px-3 sm:px-4 py-1.5 mb-5 sm:mb-6">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse2 shrink-0" style={{ boxShadow: '0 0 8px #7EE8A2' }} />
          <span className="text-accent text-[10px] sm:text-xs font-semibold tracking-widest uppercase">Open to new opportunities</span>
        </div>

        {/* Name */}
        <h1 className="font-display text-5xl sm:text-6xl md:text-8xl font-extrabold tracking-tighter leading-none mb-3">
          Nagraj<br /><span className="text-accent">Vade</span>
        </h1>

        <p className="font-display text-lg sm:text-xl md:text-2xl font-normal text-muted tracking-tight mb-4">
          MERN Stack Developer
        </p>

        <p className="max-w-xl text-muted text-sm sm:text-[15px] leading-relaxed mb-8 sm:mb-10">
          Building responsive, production-ready web applications with React.js, Next.js,
          Node.js, and MongoDB Atlas. 3+ years delivering fullstack features from UI to deployment.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-2 sm:gap-3 mb-12 sm:mb-16">
          <a href="#projects" className="btn-primary text-xs sm:text-sm px-4 sm:px-6 py-2.5 sm:py-3">
            View Projects
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </a>
          <a href="/Resume_Nagraj_Vade.pdf" download="Resume_Nagraj_Vade.pdf" className="btn-outline group text-xs sm:text-sm px-4 sm:px-6 py-2.5 sm:py-3">
            <svg className="w-3.5 h-3.5 text-accent" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
            </svg>
            Resume
          </a>
          <a href={links.portfolio} target="_blank" rel="noopener noreferrer" className="btn-outline text-xs sm:text-sm px-4 sm:px-6 py-2.5 sm:py-3">Portfolio ↗</a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline text-xs sm:text-sm px-4 sm:px-6 py-2.5 sm:py-3">LinkedIn ↗</a>
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="btn-outline text-xs sm:text-sm px-4 sm:px-6 py-2.5 sm:py-3">GitHub ↗</a>
        </div>

        {/* Stats */}
        <div className="flex gap-6 sm:gap-10 pt-6 sm:pt-8 border-t border-white/8">
          {[
            { num: '3+', label: 'Years Exp' },
            { num: '8+', label: 'Projects' },
            { num: '4+', label: 'Companies' },
          ].map(({ num, label }) => (
            <div key={label}>
              <div className="font-display text-2xl sm:text-3xl font-extrabold leading-none">
                {num.replace('+', '')}<span className="text-accent">+</span>
              </div>
              <div className="text-muted text-[10px] sm:text-xs uppercase tracking-widest font-semibold mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
