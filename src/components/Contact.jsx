import { useState } from 'react'
import { INSTAGRAM_URL } from '../constants'
import { supabase } from '../lib/supabase'

function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.target
    const email = form.email.value.trim()
    const message = form.message.value.trim()

    if (!supabase) {
      setSubmitMessage(
        'Supabase is not configured yet. Add env keys to enable form storage.'
      )
      return
    }

    setIsSubmitting(true)
    setSubmitMessage('')

    const { error } = await supabase.from('contact_messages').insert({
      email,
      message,
    })

    setIsSubmitting(false)

    if (error) {
      setSubmitMessage(
        'Could not send your message right now. Please try again in a moment.'
      )
      return
    }

    form.reset()
    setSubmitMessage('Thanks! Your message has been sent.')
  }

  return (
    <section id="contact">
      <div className="wrapper">
        <div className="form-wrapper">
          <h4>Send us a message</h4>
          <p className="form-subtitle">We&apos;ll get back to you soon.</p>
          <form id="form" onSubmit={handleSubmit}>
            <div className="message-form">
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Your email"
                required
              />
              <textarea
                id="message"
                name="message"
                placeholder="Your message"
                rows={5}
                required
              />
              <input
                type="submit"
                id="submit"
                value={isSubmitting ? 'Sending...' : 'Send'}
                className="submit"
                disabled={isSubmitting}
              />
              {submitMessage ? (
                <p className="form-feedback" role="status" aria-live="polite">
                  {submitMessage}
                </p>
              ) : null}
            </div>
          </form>
        </div>
        <div className="contact-wrapper">
          <h4>See our designs</h4>
          <div className="wrapper">
            <ul className="social-menu">
              <li>
                <a href="#" aria-label="Etsy">
                  <i className="fa fa-etsy" aria-hidden="true"></i>
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <i className="fa fa-instagram" aria-hidden="true"></i>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="copy-wrapper">
          <h6>
            <i className="fa fa-copyright" aria-hidden="true"></i> © Flora &
            Frame
          </h6>
        </div>
      </div>
    </section>
  )
}

export default Contact
