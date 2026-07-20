// frontend/src/components/Sidebar.jsx
import "../styles/sidebar.scss";
import React from 'react'
import { NavLink } from 'react-router-dom'
import {
  FiGrid,
  FiPieChart,
  FiUserCheck,
  FiActivity,
  FiInfo,
  FiX,
  FiTrendingUp,
} from 'react-icons/fi'

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: FiGrid, end: true },
  { to: '/analytics', label: 'Analytics', icon: FiPieChart },
  { to: '/risk-analyzer', label: 'Risk Analyzer', icon: FiUserCheck },
  { to: '/model-performance', label: 'Model Performance', icon: FiActivity },
  { to: '/about', label: 'About Project', icon: FiInfo },
]

function Sidebar({ collapsed, mobileOpen, onCloseMobile }) {
  return (
    <>
      <aside
        className={[
          'hr-sidebar',
          collapsed ? 'hr-sidebar--collapsed' : '',
          mobileOpen ? 'hr-sidebar--mobile-open' : '',
        ].join(' ')}
      >
        <div className="hr-sidebar__brand">
          <span className="hr-sidebar__brand-mark">
            <FiTrendingUp size={20} />
          </span>
          {!collapsed && (
            <span className="hr-sidebar__brand-text">
              HR Insight <strong>AI</strong>
            </span>
          )}
          <button
            type="button"
            className="hr-sidebar__close-mobile"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
          >
            <FiX size={20} />
          </button>
        </div>

        <nav className="hr-sidebar__nav">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                'hr-sidebar__link' + (isActive ? ' hr-sidebar__link--active' : '')
              }
              title={collapsed ? label : undefined}
            >
              <span className="hr-sidebar__link-icon">
                <Icon size={19} />
              </span>
              {!collapsed && <span className="hr-sidebar__link-label">{label}</span>}
            </NavLink>
          ))}
        </nav>

        {!collapsed && (
         <div className="hr-sidebar__footer-card">
  <p className="hr-sidebar__footer-title">Production Model</p>

  <div className="hr-sidebar__footer-row">
    <span className="hr-sidebar__pulse" />
    <span>Logistic Regression</span>
  </div>

  <div className="hr-sidebar__footer-row">
    <strong>Accuracy:</strong>
    <span>75.01%</span>
  </div>

  <div className="hr-sidebar__footer-row">
    <strong>F1 Score:</strong>
    <span>76.28%</span>
  </div>

  <div className="hr-sidebar__footer-row">
    <strong>Status:</strong>
    <span className="status-live">Live</span>
  </div>
</div>
        )}
      </aside>

      {mobileOpen && (
        <div
          className="hr-sidebar__overlay"
          onClick={onCloseMobile}
          role="presentation"
        />
      )}
    </>
  )
}

export default Sidebar