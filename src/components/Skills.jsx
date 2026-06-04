import { skillGroups } from '../data'

export default function Skills() {
  return (
    <section id="skills" className="section-wrapper">
      <p className="section-label">Expertise</p>
      <h2 className="section-title">Tech Stack</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/7 rounded-xl overflow-hidden border border-white/7">
        {skillGroups.map((group) => (
          <div key={group.title} className="bg-bg-2 p-5 sm:p-6 hover:bg-bg-3 transition-colors duration-200">
            <p className="text-accent-blue text-[10px] sm:text-xs font-semibold tracking-widest uppercase mb-3 sm:mb-4">
              {group.title}
            </p>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {group.skills.map((skill) => (
                <span key={skill} className="skill-tag text-[11px] sm:text-xs">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
