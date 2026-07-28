import { skills } from '../../data/portfolioData'
import SectionHeading from '../SectionHeading/SectionHeading'
import './Skills.css'

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <SectionHeading command="skills --list" title="Skills" />

      <div className="skills__grid">
        {skills.map((group) => (
          <div className="skills__group card" key={group.category}>
            <h3 className="skills__category mono">{group.category}</h3>
            <ul className="skills__items">
              {group.items.map((item) => (
                <li className="tag" key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
