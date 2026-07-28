import { useScrollPosition } from '../../hooks/useScrollPosition'
import './ScrollToTop.css'

export default function ScrollToTop() {
  const visible = useScrollPosition(500)

  if (!visible) return null

  return (
    <button
      className="scroll-top mono"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
    >
      ↑
    </button>
  )
}
