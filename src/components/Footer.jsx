import React from 'react';
import { Link } from 'react-router-dom';
import "./footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-about">
          <h3>About Mehar Tour & Travels</h3>
          <p>
            Your trusted travel companion for Himachal & Jammu-Kashmir. 
            We provide customized tour packages for families, couples, groups, and adventure lovers.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/tours">Tours & Packages</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p><strong>Phone:</strong>  +91 8580593956</p>
          <p><strong>Email:</strong> mehartours@gmail.com</p>
          <p><strong>Address:</strong> Shimla, Himachal Pradesh, India</p>
        </div>

        <div className="footer-social">
          <h3>Follow Us</h3>
          <div className="social-icons"style={{marginBottom:"10px"}}>
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
          </div>
          <div>
            <a href="/admin-login" className="admin-link"style={{textDecoration:"none",color:"#fff"}}>Admin Login</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Mehar Tour And Travels. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
