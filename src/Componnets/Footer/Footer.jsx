import React from 'react'
import "./Footer.css";

const Footer = () => {
  return (
    <>
   <footer className="footer">
  <div className="footer-question">
    Questions? Call <a href="#">000-800-919-1743</a>
  </div>

  <div className="footer-links">
    <div className="footer-column">
      <a href="#">FAQ</a>
      <a href="#">Investor Relations</a>
      <a href="#">Privacy</a>
      <a href="#">Speed Test</a>
    </div>

    <div className="footer-column">
      <a href="#">Help Centre</a>
      <a href="#">Jobs</a>
      <a href="#">Cookie Preferences</a>
      <a href="#">Legal Notices</a>
    </div>

    <div className="footer-column">
      <a href="#">Account</a>
      <a href="#">Ways to Watch</a>
      <a href="#">Corporate Information</a>
      <a href="#">Only on Netflix</a>
    </div>

    <div className="footer-column">
      <a href="#">Media Centre</a>
      <a href="#">Terms of Use</a>
      <a href="#">Contact Us</a>
    </div>
  </div>

  <select>
    <option>English</option>
    <option>Hindi</option>
  </select>

  <div className="footer-country">Netflix India</div>
</footer>

    
    </>
  )
}

export default Footer
