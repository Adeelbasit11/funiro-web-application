import React from "react";
import "./ContactForm.css";

const ContactForm = () => {
  return (
    <form className="contact-form">

      <div className="form-group">
        <label>Your name</label>
        <input type="text" placeholder="Abc" />
      </div>

      <div className="form-group">
        <label>Email address</label>
        <input type="email" placeholder="Abc@def.com" />
      </div>

      <div className="form-group">
        <label>Subject</label>
        <input type="text" placeholder="This is an optional" />
      </div>

      <div className="form-group">
        <label>Message</label>
        <textarea placeholder="Hi! I'd like to ask about"></textarea>
      </div>

      <button type="submit" className="submit-btn">
        Submit
      </button>

    </form>
  );
};

export default ContactForm;
