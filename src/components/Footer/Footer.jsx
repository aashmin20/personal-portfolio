import { profile } from '../../data/portfolioData'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <p className="mono">
        © {new Date().getFullYear()} {profile.name} — built with React
      </p>
    </footer>
  )
}
