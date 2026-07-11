import React from 'react';

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Kovidha Developers & Granites Pvt Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
