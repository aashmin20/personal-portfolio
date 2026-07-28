import { useState } from 'react'
import { profile } from '../../data/portfolioData'
import SectionHeading from '../SectionHeading/SectionHeading'
import './Contact.css'

const initialForm = { name: '', email: '', message: '' }

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Name is required.'
  if (!form.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!form.message.trim()) {
    errors.message = 'Message is required.'
  } else if (form.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.'
  }
  return errors
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | success

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate(form)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      // No backend wired up yet — replace with a real submit call
      // (e.g. an API route, EmailJS, or a form service) when you deploy.
      setStatus('success')
      setForm(initialForm)
    }
  }

  return (
    <section id="contact" className="section contact">
      <SectionHeading command="mail --compose" title="Contact" />

      <div className="contact__grid">
        <div className="contact__details card">
          <dl className="contact__list">
            <div className="contact__item">
              <dt className="mono">email</dt>
              <dd>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </dd>
            </div>
            <div className="contact__item">
              <dt className="mono">phone</dt>
              <dd>{profile.phone}</dd>
            </div>
            <div className="contact__item">
              <dt className="mono">location</dt>
              <dd>{profile.location}</dd>
            </div>
            <div className="contact__item">
              <dt className="mono">social</dt>
              <dd className="contact__social">
                <a href={profile.social.github} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
                <a href={profile.social.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <form className="contact__form card" onSubmit={handleSubmit} noValidate>
          <div className="contact__field">
            <label htmlFor="name" className="mono">
              name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
            {errors.name && (
              <p className="contact__error" id="name-error">
                {errors.name}
              </p>
            )}
          </div>

          <div className="contact__field">
            <label htmlFor="email" className="mono">
              email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && (
              <p className="contact__error" id="email-error">
                {errors.email}
              </p>
            )}
          </div>

          <div className="contact__field">
            <label htmlFor="message" className="mono">
              message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'message-error' : undefined}
            />
            {errors.message && (
              <p className="contact__error" id="message-error">
                {errors.message}
              </p>
            )}
          </div>

          <button type="submit" className="btn btn-primary">
            Send Message
          </button>

          {status === 'success' && (
            <p className="contact__success mono" role="status">
              Message ready to send — connect a form service to deliver it.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
