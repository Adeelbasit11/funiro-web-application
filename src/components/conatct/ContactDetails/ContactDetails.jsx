import React from "react";
import { FiMapPin, FiPhone, FiClock } from "react-icons/fi";
import "./ContactDetails.css";

const ContactDetails = () => {
  return (
    <div className="contact-details">
      
      <div className="detail-item">
        <FiMapPin className="icon" />
        <div>
          <h4>Address</h4>
          <p>
            236 5th SE Avenue,<br />
            New York NY10000,<br />
            United States
          </p>
        </div>
      </div>

      <div className="detail-item">
        <FiPhone className="icon" />
        <div>
          <h4>Phone</h4>
          <p>
            Mobile: +(84) 546-6789<br />
            Hotline: +(84) 456-6789
          </p>
        </div>
      </div>

      <div className="detail-item">
        <FiClock className="icon" />
        <div>
          <h4>Working Time</h4>
          <p>
            Monday–Friday: 9:00 – 22:00<br />
            Saturday–Sunday: 9:00 – 21:00
          </p>
        </div>
      </div>

    </div>
  );
};

export default ContactDetails;
