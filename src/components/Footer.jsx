// frontend/src/components/Footer.jsx
import React from 'react'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import "../styles/footer.scss";

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="hr-footer">
      <div className="hr-footer__left">
        <span className="hr-footer__copy">
          © {year} HR Insight AI. All rights reserved.
        </span>
        <span className="hr-footer__divider" />
        <span className="hr-footer__version">v1.0.0</span>
      </div>

      <div className="hr-footer__center">
        <span>Built with React, Flask &amp; Scikit-Learn</span>
      </div>

      <div className="hr-footer__right">
        <a href="#" aria-label="GitHub" className="hr-footer__icon-link">
          <FiGithub size={16} />
        </a>
        <a href="#" aria-label="LinkedIn" className="hr-footer__icon-link">
          <FiLinkedin size={16} />
        </a>
        <a href="#" aria-label="Contact" className="hr-footer__icon-link">
          <FiMail size={16} />
        </a>
      </div>
    </footer>
  )
}

export default Footer