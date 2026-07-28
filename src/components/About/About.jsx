import { about } from '../../data/portfolioData'
import SectionHeading from '../SectionHeading/SectionHeading'
import './About.css'

export default function About() {
  return (
    <section id="about" className="section about">
      <SectionHeading command="cat about.md" title="About" />

      <p className="about__summary">{about.summary}</p>

      <div className="about__grid">
        <div className="about__card card">
          <h3 className="about__card-title mono">Education</h3>
          {about.education.map((edu, idx) => (
            <div className="about__edu" key={idx}>
              <p className="about__edu-school">{edu.school}</p>
              <p className="about__edu-meta mono">
                {edu.institution} · {edu.years}
              </p>
              {edu.detail && <p className="about__edu-detail">{edu.detail}</p>}
            </div>
          ))}
        </div>

        <div className="about__card card">
          <h3 className="about__card-title mono">Experience</h3>
          <div className="about__edu">
            <p className="about__edu-school">{about.experience.role}</p>
            <p className="about__edu-meta mono">{about.experience.years}</p>
            <p className="about__edu-detail">{about.experience.detail}</p>
          </div>

          <h3 className="about__card-title mono about__card-title--spaced">Objective</h3>
          <p className="about__edu-detail">{about.objective}</p>
        </div>

        <div className="about__card card about__card--wide">
          <h3 className="about__card-title mono">Certifications &amp; Achievements</h3>
          <ul className="about__cert-list">
            {about.certifications.map((cert) => (
              <li key={cert}>{cert}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
