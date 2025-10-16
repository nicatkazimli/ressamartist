import React from "react";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-container">
      {/* SOL PANEL */}
      <div className="contact-left">
        <h2>Əlaqə</h2>
        <p className="contact-text">
          “Hər tablom bir hekayədir. Sualın, sifarişin və ya fikrin varsa, məmnuniyyətlə cavablayaram.”
        </p>

        <div className="info-item">
          <svg className="icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
            <path d="M8 0a5 5 0 0 0-5 5c0 4.5 5 11 5 11s5-6.5 5-11a5 5 0 0 0-5-5z"/>
          </svg>
          <span>Məkan: Bakı, Azərbaycan</span>
        </div>

        <div className="info-item">
          <svg className="icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
            <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-.5a.5.5 0 0 0-.5.5v.217l6 3.6 6-3.6V4a.5.5 0 0 0-.5-.5H2z"/>
          </svg>
          <span>Email: example@gmail.com</span>
        </div>

        <div className="info-item">
          <svg className="icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20 3a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18l4-4h12a2 2 0 0 0 2-2V3z"/>
          </svg>
          <span>WhatsApp: +994 51 356 28 38</span>
        </div>

         <div className="social-icons">
          <a href="#" className="social-icon" data-tooltip="Instagram"><FaInstagram /> Instagram</a>
          <a href="#" className="social-icon" data-tooltip="Facebook"><FaFacebookF /> Facebook</a>
          <a href="#" className="social-icon" data-tooltip="TikTok"><FaTiktok /> TikTok</a>
        </div>
      </div>

      <div className="contact-right">
        <h2>Mesaj Göndər</h2>
        <form>
          <input type="text" placeholder="Adınız" required />
          <input type="email" placeholder="Email ünvanınız" required />
          <textarea placeholder="Mesajınız..." rows="5" required></textarea>
          <div className="contact-buttons">
            <button type="submit" className="submit-btn">Göndər</button>
            <a 
              href="https://wa.me/994513562838" 
              target="_blank" 
              rel="noopener noreferrer"
              className="whatsapp-btn"
            >
              WhatsApp ilə
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;