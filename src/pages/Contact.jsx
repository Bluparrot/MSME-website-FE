import ContactHero from "../components/contact/ContactHero";
import ContactInfo from "../components/contact/ContactInfo";
import ContactForm from "../components/contact/ContactForm";
import VisitSteps from "../components/contact/VisitSteps";

function Contact() {
  return (
    <div className="contact-page">
      <ContactHero />
      <ContactInfo />
      <ContactForm />
      <VisitSteps />
    </div>
  );
}

export default Contact;
