// frontend/src/pages/Dashboard.jsx
import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import "../styles/dashboard.scss";
import {
  FiUsers,
  FiDatabase,
  FiLayers,
  FiCpu,
  FiTarget,
  FiArrowRight,
  FiPieChart,
  FiUserCheck,
  FiActivity,
  FiInfo,
  FiTrendingUp,
  FiShield,
} from 'react-icons/fi'

// ---------------------------------------------------------------------------
// Lightweight count-up counter (no external dependency — react-countup was
// intentionally left out of package.json to keep the stack minimal).
// ---------------------------------------------------------------------------
function useCountUp(target, duration = 1400, start = false) {
  const [value, setValue] = useState(0)
  const rafRef = useRef(null)

  useEffect(() => {
    if (!start) return undefined
    const startTime = performance.now()
    const from = 0

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease-out-cubic
      setValue(from + (target - from) * eased)
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        setValue(target)
      }
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [target, duration, start])

  return value
}

const QUICK_STATS = [
  {
    id: 'employees',
    label: 'Total Employees',
    value: 1470,
    decimals: 0,
    suffix: '',
    icon: FiUsers,
    tone: 'primary',
  },
  {
    id: 'dataset',
    label: 'Dataset Size',
    value: 1470,
    decimals: 0,
    suffix: ' rows',
    icon: FiDatabase,
    tone: 'info',
  },
  {
    id: 'features',
    label: 'Features Used',
    value: 32,
    decimals: 0,
    suffix: '',
    icon: FiLayers,
    tone: 'stay',
  },
  {
    id: 'models',
    label: 'Models Used',
    value: 6,
    decimals: 0,
    suffix: '',
    icon: FiCpu,
    tone: 'medium',
  },
  {
    id: 'accuracy',
    label: 'Best Model Accuracy',
    value: 75.01,
    decimals: 1,
    suffix: '%',
    icon: FiTarget,
    tone: 'high',
  },
]

const NAV_CARDS = [
  {
    to: '/analytics',
    icon: FiPieChart,
    title: 'Analytics Dashboard',
    desc: 'Explore attrition patterns across departments, income bands, satisfaction and performance data.',
  },
  {
    to: '/risk-analyzer',
    icon: FiUserCheck,
    title: 'Employee Risk Analyzer',
    desc: 'Run an individual employee profile through the model to get a live attrition risk prediction.',
  },
  {
    to: '/model-performance',
    icon: FiActivity,
    title: 'Model Performance',
    desc: 'Compare Logistic Regression, KNN, Naive Bayes, Decision Tree, Random Forest and SVC performance metrics.',
  },
  {
    to: '/about',
    icon: FiInfo,
    title: 'About This Project',
    desc: 'Read the problem statement, dataset details, ML workflow and future roadmap.',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  }),
}

function StatCard({ stat, index }) {
  const [inView, setInView] = useState(false)
  const value = useCountUp(stat.value, 1400, inView)
  const Icon = stat.icon

  return (
    <motion.div
      className="col-6 col-md-4 col-xl"
      custom={index}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-40px' }}
      variants={fadeUp}
      onViewportEnter={() => setInView(true)}
    >
      <div className={`stat-card stat-card--${stat.tone} card-surface card-surface--hover`}>
        <div className="stat-card__icon">
          <Icon size={20} />
        </div>
        <p className="stat-card__value text-mono">
          {value.toFixed(stat.decimals)}
          {stat.suffix}
        </p>
        <p className="stat-card__label">{stat.label}</p>
      </div>
    </motion.div>
  )
}

function Dashboard() {
  return (
    <div className="dashboard-page">
      {/* ---------------- Hero ---------------- */}
      <motion.section
        className="hero-section"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        <div className="hero-section__content">
          <span className="badge-pill badge-stay hero-section__eyebrow">
            <FiShield size={12} /> Enterprise HR Analytics Platform
          </span>
          <h1 className="hero-section__title">
            Know who's at risk of leaving <span className="text-gradient">before it happens.</span>
          </h1>
          <p className="hero-section__desc">
           HR Insight AI combines a trained Logistic Regression classifier with an explainable analytics dashboard, giving HR leaders early, transparent visibility into employee attrition risk — down to the individual factors driving each prediction.
          </p>
          <div className="hero-section__actions">
            <Link to="/risk-analyzer" className="btn-primary-gradient">
              Analyze an Employee <FiArrowRight size={16} />
            </Link>
            <Link to="/analytics" className="btn-secondary-outline">
              View Analytics
            </Link>
          </div>
        </div>

        <div className="hero-section__visual">
          <div className="hero-pulse-card glass-panel">
            <div className="hero-pulse-card__header">
              <span>Organizational Health Pulse</span>
              <span className="hero-pulse-card__live">
                <span className="hr-sidebar__pulse" /> Live
              </span>
            </div>
            <svg viewBox="0 0 300 90" className="hero-pulse-svg" preserveAspectRatio="none">
              <polyline
                points="0,45 30,45 45,15 60,70 75,30 95,45 130,45 145,20 160,65 175,45 210,45 225,15 240,70 255,30 275,45 300,45"
                fill="none"
                stroke="url(#pulseGradient)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <defs>
                <linearGradient id="pulseGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#2454FF" />
                  <stop offset="100%" stopColor="#16B8A6" />
                </linearGradient>
              </defs>
            </svg>
            <div className="hero-pulse-card__footer">
              <div>
                <p className="hero-pulse-card__metric text-mono">83%</p>
                <span>Retention Rate</span>
              </div>
              <div>
                <p className="hero-pulse-card__metric text-mono">17%</p>
                <span>Attrition Rate</span>
              </div>
              <div>
                <p className="hero-pulse-card__metric text-mono">218</p>
                <span>At-Risk Employees</span>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ---------------- Quick stats ---------------- */}
      <section className="quick-stats-section">
        <div className="section-heading">
          <h2>Platform at a Glance</h2>
          <p>Core figures behind the dataset and the model currently in production.</p>
        </div>
        <div className="row g-4">
          {QUICK_STATS.map((stat, i) => (
            <StatCard stat={stat} index={i} key={stat.id} />
          ))}
        </div>
      </section>

      {/* ---------------- Introduction ---------------- */}
      <section className="intro-section">
        <div className="row g-4 align-items-stretch">
          <motion.div
            className="col-lg-7"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
          >
            <div className="card-surface intro-card">
              <h3>What This Platform Does</h3>
              <p>
                HR Insight AI ingests structured employee records — tenure, compensation,
                satisfaction scores, overtime patterns and performance history — and runs them
                through a trained classification model to estimate the likelihood that an
                employee will leave the organization.
              </p>
              <p>
                Every prediction ships with an explainability layer: the specific factors that
                pushed the risk score up or down, and a set of concrete, actionable
                recommendations HR teams can act on immediately, rather than a black-box
                percentage.
              </p>
              <ul className="intro-checklist">
                <li><FiTrendingUp size={16} /> Real-time individual risk scoring</li>
                <li><FiTrendingUp size={16} /> Department and organization-wide analytics</li>
                <li><FiTrendingUp size={16} /> Transparent, factor-level explanations</li>
                <li><FiTrendingUp size={16} /> Six-model performance comparison</li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            className="col-lg-5"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            custom={1}
          >
            <div className="card-surface intro-card intro-card--accent">
              <h3>Best Performing Model</h3>
              <p className="intro-card__model-name">Logistic Regression</p>
              <div className="intro-metric-grid">
                <div>
                  <span className="intro-metric-grid__value text-mono">75.01%</span>
                  <span className="intro-metric-grid__label">Accuracy</span>
                </div>
                <div>
                  <span className="intro-metric-grid__value text-mono">0.8396</span>
                  <span className="intro-metric-grid__label">ROC-AUC</span>
                </div>
                <div>
                  <span className="intro-metric-grid__value text-mono">0.7628</span>
                  <span className="intro-metric-grid__label">F1 Score</span>
                </div>
                <div>
                  <span className="intro-metric-grid__value text-mono">0.7596</span>
                  <span className="intro-metric-grid__label">Precision</span>
                </div>
              </div>
              <Link to="/model-performance" className="intro-card__link">
                View full model comparison <FiArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ---------------- Navigation cards ---------------- */}
      <section className="nav-cards-section">
        <div className="section-heading">
          <h2>Explore the Platform</h2>
          <p>Jump straight into the tools built for HR analytics and decision-making.</p>
        </div>
        <div className="row g-4">
          {NAV_CARDS.map(({ to, icon: Icon, title, desc }, i) => (
            <motion.div
              className="col-md-6 col-xl-3"
              key={to}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-40px' }}
              variants={fadeUp}
              custom={i}
            >
              <Link to={to} className="nav-card card-surface card-surface--hover">
                <div className="nav-card__icon">
                  <Icon size={22} />
                </div>
                <h4>{title}</h4>
                <p>{desc}</p>
                <span className="nav-card__cta">
                  Open <FiArrowRight size={14} />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Dashboard