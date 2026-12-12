import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Camera,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react'
import CinematicText from '../../components/animations/CinematicText.jsx'
import WordReveal from '../../components/animations/WordReveal.jsx'
import contact from '../../data/contact.js'
import { buildEmailDraftUrl, buildWhatsAppDraftUrl } from '../../services/inquiryDrafts.js'
import './Contact.css'

const inquiryTypes = [
  'Brand Collaboration',
  'Paid Promotion',
  'Content Creation',
  'Event Collaboration',
  'Other',
]

function launchDraft(href, target) {
  const link = document.createElement('a')
  link.href = href
  link.target = target
  link.rel = 'noopener noreferrer'
  link.hidden = true
  document.body.append(link)
  link.click()
  link.remove()
}

function Contact({ prefersReducedMotion }) {
  const [submissionMessage, setSubmissionMessage] = useState('')
  const socialLinks = [
    { label: 'Instagram', href: contact.instagram, Icon: Camera },
    { label: 'LinkedIn', href: contact.linkedin, Icon: BriefcaseBusiness },
  ]

  const submitInquiry = (event) => {
    event.preventDefault()

    const form = event.currentTarget
    if (!form.reportValidity()) return

    const formData = new FormData(form)
    const inquiry = {
      fullName: String(formData.get('fullName') || '').trim(),
      companyName: String(formData.get('companyName') || '').trim(),
      email: String(formData.get('email') || '').trim(),
      phone: String(formData.get('phone') || '').trim(),
      inquiryType: String(formData.get('inquiryType') || ''),
      message: String(formData.get('message') || '').trim(),
    }

    const delivery = event.nativeEvent.submitter?.value
    if (delivery === 'whatsapp') {
      launchDraft(buildWhatsAppDraftUrl(inquiry, contact.whatsapp), '_blank')
      setSubmissionMessage('Your WhatsApp message is prepared. Review the details and choose Send in WhatsApp.')
      return
    }

    if (delivery === 'email') {
      launchDraft(buildEmailDraftUrl(inquiry, contact.email), '_self')
      setSubmissionMessage('Your email draft is ready. Review the details and send it from your email app.')
    }
  }

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="contact-section__inner">
        <div className="contact-section__grid">
          <motion.div
            className="contact-section__intro"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="section-kicker"><span>07</span> LET’S CONNECT</p>
            <CinematicText id="contact-title" prefersReducedMotion={prefersReducedMotion}>
              LET’S CREATE <span className="cinematic-text__accent">SOMETHING</span>{' '}
              <span className="cinematic-text__accent">EXTRAORDINARY.</span>
            </CinematicText>
            <WordReveal className="contact-section__lead" prefersReducedMotion={prefersReducedMotion}>
              A space for brands, businesses and creators to turn a good idea into a story worth sharing.
            </WordReveal>
            <p className="contact-section__invitation">
              Share a little about your project and the kind of collaboration you have in mind.
            </p>

            <div className="contact-section__socials" aria-label="Social profiles">
              {socialLinks.map(({ label, href, Icon }) => (
                <a href={href} key={label} target="_blank" rel="noreferrer">
                  <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
                  <span>{label}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
            <a className="contact-section__email" href={`mailto:${contact.email}`}>
              <Mail size={16} aria-hidden="true" />
              {contact.email}
            </a>
            <p className="contact-section__location">BASED IN {contact.location.toUpperCase()}</p>
          </motion.div>

          <motion.div
            className="contact-form-panel"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.72, delay: prefersReducedMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="contact-form-panel__heading">
              <span>PROJECT INQUIRY</span>
              <h3>Tell me what you’re imagining.</h3>
              <p>Required fields are marked with an asterisk.</p>
            </div>

            <form className="contact-form" onSubmit={submitInquiry}>
              <div className="contact-form__grid">
                <label className="contact-field">
                  <span>Full Name <i aria-hidden="true">*</i></span>
                  <input name="fullName" type="text" autoComplete="name" required maxLength="100" />
                </label>
                <label className="contact-field">
                  <span>Company / Brand Name</span>
                  <input name="companyName" type="text" autoComplete="organization" maxLength="120" />
                </label>
                <label className="contact-field">
                  <span>Email Address <i aria-hidden="true">*</i></span>
                  <input name="email" type="email" autoComplete="email" required maxLength="254" />
                </label>
                <label className="contact-field">
                  <span>Phone Number</span>
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    pattern="(?=(?:\D*\d){7,})[+]?[0-9\s().-]{7,20}"
                    title="Enter a phone number with 7 to 20 digits, spaces, or common separators."
                    maxLength="20"
                  />
                </label>
                <label className="contact-field contact-field--full">
                  <span>Inquiry Type <i aria-hidden="true">*</i></span>
                  <select name="inquiryType" defaultValue="" required>
                    <option value="" disabled>Select an inquiry type</option>
                    {inquiryTypes.map((type) => <option key={type} value={type}>{type}</option>)}
                  </select>
                </label>
                <label className="contact-field contact-field--full">
                  <span>Project Details / Message <i aria-hidden="true">*</i></span>
                  <textarea name="message" rows="4" required minLength="10" maxLength="3000" />
                </label>
              </div>

              <div className="contact-form__actions">
                <button className="contact-submit contact-submit--whatsapp" type="submit" name="delivery" value="whatsapp">
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>Prepare WhatsApp</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
                <button className="contact-submit contact-submit--email" type="submit" name="delivery" value="email">
                  <Send size={16} aria-hidden="true" />
                  <span>Prepare Email</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </div>
              <p className="contact-form__note">
                Your chosen app opens with a prepared draft. Review it and send it there; nothing is sent automatically.
              </p>
              <p className="contact-form__status" role="status" aria-live="polite">{submissionMessage}</p>
            </form>
          </motion.div>
        </div>

        <div className="contact-section__footer">
          <span>OPEN TO CREATIVE COLLABORATIONS</span>
          <a href="#home">BACK TO THE FRAME <ArrowUpRight size={15} /></a>
        </div>
      </div>
    </section>
  )
}

export default Contact
