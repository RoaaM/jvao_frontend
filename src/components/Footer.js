import React from "react";

export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>JVAO</h4>
          <p>Jordanian Virtual Astronomical Observatory</p>
          <p>Zarqa University</p>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/aboutus">About Us</a></li>
            <li><a href="/objectives">Objectives</a></li>
            <li><a href="/data">Data</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: info@jvao.edu.jo</p>
          <p>Phone: +962 X XXXX XXXX</p>
          <p>Zarqa University, Jordan</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2024 Jordanian Virtual Astronomical Observatory. All rights reserved.</p>
      </div>
    </footer>
  );
}
