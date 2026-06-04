import { projects } from '../data'

function ArrowIcon() {
  return (
    <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  )
}

function ProjectCard({ project, featured = false }) {
  return (
    <div className={`bg-bg-2 rounded-xl p-4 sm:p-5 flex flex-col border transition-all duration-200 hover:-translate-y-1 ${
      featured ? 'border-accent/20 hover:border-accent/50' : 'border-white/7 hover:border-accent/20'
    }`}>
      {/* Badges */}
      <div className="flex flex-wrap gap-2 mb-3">
        {featured && (
          <span className="inline-block bg-accent/10 border border-accent/20 text-accent text-[9px] sm:text-[10px] font-bold tracking-widest uppercase rounded px-2 py-0.5">
            Featured · Live
          </span>
        )}
        {project.title.includes('AI') && (
          <span className="inline-flex items-center gap-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[9px] sm:text-[10px] font-bold tracking-widest uppercase rounded px-2 py-0.5">
            ✦ AI
          </span>
        )}
      </div>

      <h3 className="font-display text-sm sm:text-base font-bold text-white mb-2 leading-snug">
        {project.title}
      </h3>

      <p className="text-muted text-xs sm:text-[13px] leading-relaxed flex-1 mb-3 sm:mb-4">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1 sm:gap-1.5 mb-3 sm:mb-4">
        {project.tech.map((t) => (
          <span key={t} className="tech-pill text-[10px] sm:text-xs">{t}</span>
        ))}
      </div>

      {project.link && (
        <a href={project.link} target="_blank" rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 text-accent text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-colors hover:text-white w-fit">
          View Live <ArrowIcon />
        </a>
      )}
    </div>
  )
}

export default function Projects() {
  const featured = projects.filter(p => p.featured)
  const rest = projects.filter(p => !p.featured)

  return (
    <section id="projects" className="section-wrapper">
      <p className="section-label">Work</p>
      <h2 className="section-title">Featured Projects</h2>

      {/* Featured — stack on mobile, side by side on md+ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
        {featured.map(p => <ProjectCard key={p.title} project={p} featured />)}
      </div>

      {/* Rest — 1 col mobile, 2 col sm, 3 col lg */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {rest.map(p => <ProjectCard key={p.title} project={p} />)}
      </div>
    </section>
  )
}
