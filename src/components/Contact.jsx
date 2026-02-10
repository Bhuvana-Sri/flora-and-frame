import { CONTACT_EMAIL, INSTAGRAM_URL } from '../constants'

function Contact() {
  function handleSubmit(e) {
    e.preventDefault()
    const form = e.target
    const email = form.email.value.trim()
    const message = form.message.value.trim()
    const subject = encodeURIComponent('Flora & Frame – Contact')
    const body = encodeURIComponent(`From: ${email}\n\n${message}`)
    const mailto = `mailto:${CONTACT_EMAIL.replace('&', '%26')}?subject=${subject}&body=${body}`
    window.location.href = mailto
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
                value="Send"
                className="submit"
              />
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
