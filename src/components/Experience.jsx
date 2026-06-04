import { experiences } from '../data'

export default function Experience() {
  return (
    <section id="experience" className="section-wrapper">
      <p className="section-label">Career</p>
      <h2 className="section-title">Work Experience</h2>

      <div className="relative pl-5 sm:pl-8 border-l border-white/10">
        {experiences.map((exp, i) => (
          <div key={i} className="relative mb-8 sm:mb-10 last:mb-0">
            {/* Dot */}
            <span className={`absolute -left-[21px] sm:-left-[33px] top-1.5 w-2.5 h-2.5 rounded-full bg-accent shrink-0 ${
              i === 0 ? 'ring-2 ring-accent/25' : ''
            }`} style={i === 0 ? { boxShadow: '0 0 12px rgba(126,232,162,0.4)' } : {}} />

            <h3 className="font-display text-base sm:text-lg font-bold text-white leading-tight">
              {exp.role}
            </h3>
            <p className="text-accent-blue text-xs sm:text-sm font-medium mt-0.5">
              {exp.company} · {exp.location}
            </p>
            <p className="text-muted text-[10px] sm:text-xs font-semibold tracking-wide uppercase mt-1 mb-3">
              {exp.period}
            </p>

            <ul className="space-y-1.5">
              {exp.bullets.map((point, j) => (
                <li key={j} className="flex gap-2 sm:gap-3 text-xs sm:text-[13.5px] text-muted leading-relaxed">
                  <span className="text-accent mt-0.5 shrink-0 text-[10px]">→</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
