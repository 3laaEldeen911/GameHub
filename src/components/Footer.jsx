import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaXTwitter,
  FaInstagram,
  FaDiscord,
} from "react-icons/fa6";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="footer-logo-icon">G</span>
            <span className="footer-logo-text">GameVerse</span>
          </div>
          <p className="footer-tagline">
            GameVerse — Where every gamer levels up! From epic AAA adventures to
            indie gems, grab the hottest deals on PC, Xbox, PlayStation &amp;
            Nintendo. Play more, pay less. 🎮
          </p>
        </div>

        {/* My Account */}
        <div className="footer-col">
          <h4 className="footer-col-title">My Account</h4>
          <ul className="footer-col-links">
            <li>
              <Link to="/login">My Account</Link>
            </li>
            <li>
              <Link to="/orders">My Orders</Link>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div className="footer-col">
          <h4 className="footer-col-title">Support</h4>
          <ul className="footer-col-links">
            <li>
              <Link to="/terms">Terms and conditions</Link>
            </li>
            <li>
              <Link to="/privacy">Privacy and cookie policy</Link>
            </li>
            <li>
              <Link to="/refund">Refund policy</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Divider + Socials */}
      <div className="footer-bottom">
        <div className="footer-socials">
          <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="footer-social-btn">
            <FaFacebookF />
          </a>
          <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X / Twitter" className="footer-social-btn">
            <FaXTwitter />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="footer-social-btn">
            <FaInstagram />
          </a>
          <a href="https://discord.com" target="_blank" rel="noreferrer" aria-label="Discord" className="footer-social-btn">
            <FaDiscord />
          </a>
        </div>
      </div>

      <p className="footer-copy">
        Copyright GameVerse 2023, all rights reserved
      </p>
    </footer>
  );
}
