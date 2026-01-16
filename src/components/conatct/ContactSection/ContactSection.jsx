import React from "react";
import ContactDetails from "../ContactDetails/ContactDetails";
import ContactForm from "../ContactForm/ContactForm";
import "./ContactSection.css";

const ContactSection = () => {
  return (
    <section className="contact-section">
      <ContactDetails />
      <ContactForm />
    </section>
  );
};

export default ContactSection;
