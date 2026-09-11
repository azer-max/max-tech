import ContactHero from "./sections/ContactHero/ContactHero.jsx";
import ContactForm from "./sections/ContactForm/ContactForm.jsx";
import "./Contact.css";

export default function Contact() {
  return (
    <div className="contact-page">
      <ContactHero />
      <ContactForm />
    </div>
  );
}
