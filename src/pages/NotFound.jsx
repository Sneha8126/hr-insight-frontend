// frontend/src/pages/NotFound.jsx
import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiAlertCircle } from 'react-icons/fi'

function NotFound() {
  return (
    <motion.div
      className="not-found-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="not-found-page__icon">
        <FiAlertCircle size={40} />
      </div>
      <p className="not-found-page__code text-mono">404</p>
      <h2>Page not found</h2>
      <p className="not-found-page__desc">
        The page you're looking for doesn't exist or may have been moved. Head back to the
        dashboard to keep exploring.
      </p>
      <Link to="/" className="btn-primary-gradient">
        <FiArrowLeft size={16} /> Back to Dashboard
      </Link>
    </motion.div>
  )
}

export default NotFound