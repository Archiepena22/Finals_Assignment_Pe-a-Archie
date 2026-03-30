import ContactForm from '../components/ContactForm'
import ContactInfo from '../components/ContactInfo'
import SiteFooter from '../components/SiteFooter'
import SiteHeader from '../components/SiteHeader'

export default function Contact() {
  return (
    <div className="page-content">
      <SiteHeader
        title="Contact Me"
        subtitle="Let us build something great together. Send a message or connect online."
      />
      <div className="contact-grid">
        <ContactForm />
        <ContactInfo />
      </div>
      <SiteFooter />
    </div>
  )
}
