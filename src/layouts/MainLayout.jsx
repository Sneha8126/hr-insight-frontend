// frontend/src/layouts/MainLayout.jsx
import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Sidebar from '../components/Sidebar.jsx'
import Footer from '../components/Footer.jsx'

function MainLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  // Close the mobile sidebar drawer automatically on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const toggleCollapsed = () => setCollapsed((prev) => !prev)
  const toggleMobile = () => setMobileOpen((prev) => !prev)

  return (
    <div className="app-shell">
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className={`app-main ${collapsed ? 'app-main--collapsed' : ''}`}>
        <Navbar
          onToggleSidebar={toggleCollapsed}
          onToggleMobileSidebar={toggleMobile}
          sidebarCollapsed={collapsed}
        />

        <main className="app-content page-enter" key={location.pathname}>
          {children}
        </main>

        <Footer />
      </div>
    </div>
  )
}

export default MainLayout