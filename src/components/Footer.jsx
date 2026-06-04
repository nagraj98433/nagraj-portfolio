export default function Footer() {
  return (
    <footer className="text-center py-8 border-t border-white/5 text-muted text-xs">
      Built with <span className="text-accent">♥</span> using React + Tailwind
      &nbsp;·&nbsp; Nagraj Vade © {new Date().getFullYear()}
    </footer>
  )
}
