// frontend/src/components/Navbar.jsx
import "../styles/navbar.scss";
import React, { useState, useRef, useEffect } from 'react'
import {
  FiMenu,
  FiSearch,
  FiBell,
  FiChevronDown,
  FiUser,
  FiSettings,
  FiLogOut,
  FiHelpCircle,
} from 'react-icons/fi'

const NOTIFICATIONS = [
  {
    id: 1,
    title: 'High-risk employee flagged',
    detail: 'Priya Nair (Engineering) scored 87% attrition risk.',
    time: '12m ago',
    tone: 'high',
  },
  {
    id: 2,
    title: 'Monthly report ready',
    detail: 'July attrition analytics report has been generated.',
    time: '2h ago',
    tone: 'info',
  },
  {
    id: 3,
    title: 'Model retrained',
    detail: 'Gradient Boosting model accuracy improved to 89.4%.',
    time: '1d ago',
    tone: 'stay',
  },
]

function Navbar({ onToggleSidebar, onToggleMobileSidebar }) {
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const notifRef = useRef(null)
  const profileRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false)
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header className="hr-navbar glass-panel">
      <div className="hr-navbar__left">
        <button
          type="button"
          className="hr-navbar__icon-btn hr-navbar__icon-btn--desktop"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
        >
          <FiMenu size={20} />
        </button>
        <button
          type="button"
          className="hr-navbar__icon-btn hr-navbar__icon-btn--mobile"
          onClick={onToggleMobileSidebar}
          aria-label="Open navigation menu"
        >
          <FiMenu size={20} />
        </button>

        <div className="hr-navbar__search">
          <FiSearch size={16} className="hr-navbar__search-icon" />
          <input
            type="text"
            placeholder="Search employees, reports, insights..."
            aria-label="Search"
          />
        </div>
      </div>

      <div className="hr-navbar__right">
        <div className="hr-navbar__notif" ref={notifRef}>
          <button
            type="button"
            className="hr-navbar__icon-btn hr-navbar__bell"
            onClick={() => setNotifOpen((v) => !v)}
            aria-label="Notifications"
          >
            <FiBell size={19} />
            <span className="hr-navbar__badge">3</span>
          </button>

          {notifOpen && (
            <div className="hr-navbar__dropdown hr-navbar__dropdown--notif">
              <div className="hr-navbar__dropdown-header">
                <span>Notifications</span>
                <span className="badge-pill badge-risk-medium">3 new</span>
              </div>
              <div className="hr-navbar__dropdown-body">
                {NOTIFICATIONS.map((n) => (
                  <div className="hr-notif-item" key={n.id}>
                    <span className={`hr-notif-item__dot hr-notif-item__dot--${n.tone}`} />
                    <div className="hr-notif-item__content">
                      <p className="hr-notif-item__title">{n.title}</p>
                      <p className="hr-notif-item__detail">{n.detail}</p>
                      <span className="hr-notif-item__time">{n.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button type="button" className="hr-navbar__dropdown-footer">
                View all notifications
              </button>
            </div>
          )}
        </div>

        <div className="hr-navbar__profile" ref={profileRef}>
          <button
            type="button"
            className="hr-navbar__profile-btn"
            onClick={() => setProfileOpen((v) => !v)}
          >
            <span className="hr-navbar__avatar">SR</span>
            <span className="hr-navbar__profile-info">
              <span className="hr-navbar__profile-name">Sneha Rajput</span>
              <span className="hr-navbar__profile-role">HR Analytics Lead</span>
            </span>
            <FiChevronDown size={16} />
          </button>

          {profileOpen && (
            <div className="hr-navbar__dropdown hr-navbar__dropdown--profile">
              <button type="button" className="hr-profile-item">
                <FiUser size={16} /> My Profile
              </button>
              <button type="button" className="hr-profile-item">
                <FiSettings size={16} /> Settings
              </button>
              <button type="button" className="hr-profile-item">
                <FiHelpCircle size={16} /> Help &amp; Support
              </button>
              <div className="hr-profile-divider" />
              <button type="button" className="hr-profile-item hr-profile-item--danger">
                <FiLogOut size={16} /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar