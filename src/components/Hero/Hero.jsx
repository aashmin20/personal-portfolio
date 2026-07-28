import { useEffect, useState } from 'react'
import { profile } from '../../data/portfolioData'
import './Hero.css'

const LINES = [
  { prompt: 'whoami', output: profile.name },
  { prompt: 'role --current', output: profile.title },
  { prompt: 'intro --short', output: profile.intro },
]

export default function Hero() {
  const [visibleLines, setVisibleLines] = useState(0)
  const [typedOutput, setTypedOutput] = useState('')

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisibleLines(LINES.length)
      return
    }

    if (visibleLines >= LINES.length) return

    const current = LINES[visibleLines].output
    let charIndex = 0
    setTypedOutput('')

    const typeInterval = setInterval(() => {
      charIndex += 1
      setTypedOutput(current.slice(0, charIndex))
      if (charIndex >= current.length) {
        clearInterval(typeInterval)
        setTimeout(() => setVisibleLines((prev) => prev + 1), 350)
      }
    }, 18)

    return () => clearInterval(typeInterval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleLines])

  return (
    <section id="home" className="hero section">
      <div className="hero__terminal card">
        <div className="hero__terminal-bar">
          <span className="hero__dot hero__dot--red" />
          <span className="hero__dot hero__dot--yellow" />
          <span className="hero__dot hero__dot--green" />
          <span className="hero__terminal-title mono">bash — portfolio</span>
        </div>

        <div className="hero__terminal-body mono">
          {LINES.slice(0, visibleLines).map((line, idx) => (
            <div className="hero__line" key={idx}>
              <p className="hero__prompt">
                <span className="hero__prompt-symbol">➜</span> {line.prompt}
              </p>
              <p className="hero__output">{line.output}</p>
            </div>
          ))}

          {visibleLines < LINES.length && (
            <div className="hero__line">
              <p className="hero__prompt">
                <span className="hero__prompt-symbol">➜</span> {LINES[visibleLines].prompt}
              </p>
              <p className="hero__output">
                {typedOutput}
                <span className="hero__cursor" aria-hidden="true" />
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="hero__photo-wrap">
        <img className="hero__photo" src={profile.avatar} alt={profile.name} />
      </div>

      <div className="hero__actions">
        <a className="btn btn-primary" href={profile.resumeUrl} download>
          Download Resume
        </a>
        <a className="btn" href="#contact" onClick={(e) => {
          e.preventDefault()
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
        }}>
          Contact Me
        </a>
      </div>
    </section>
  )
}
