import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        {/* الجزء الأيسر - النص والفورم */}
        <div className="footer-left">
          <h2>JOIN THE DIRTY REVOLUTION</h2>
          <p>
            Be the first to hear about new drops, filthy ideas, and the products your dog actually needs.
            Plus, receive 20% off your first order. By signing up, you agree to our privacy policy,
            and of course, you’re free to unsubscribe at any time.
          </p>

          <form className="footer-form">
            <input type="email" placeholder="Email" />
            <input type="text" placeholder="Your dog's name" />
            <button type="submit">SIGN UP ↴</button>
          </form>
        </div>

        {/* الجزء الأيمن - الأعمدة */}
        <div className="footer-right">
          <div className="footer-column">
            <h4>QUICK LINKS</h4>
            <ul>
              <li><a href="#">Store</a></li>
              <li><a href="#">Magazine</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>CONNECT</h4>
            <ul>
              <li><a href="#">Contacts</a></li>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">Are.na</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>LEGAL STUFF</h4>
            <ul>
              <li><a href="#">Terms & Conditions</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>ABOUT</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">FAQs</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* الجزء السفلي */}
      <div className="footer-bottom">
        <p>All rights reserved © 2025, mud™</p>
        <img
          src="https://moremud.co/images/footer/mud_logo_5.svg"
          alt="mud logo"
          className="footer-logo"
        />
      </div>
    </footer>
  );
}
