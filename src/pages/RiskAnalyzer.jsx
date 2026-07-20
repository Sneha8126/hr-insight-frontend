// frontend/src/pages/RiskAnalyzer.jsx
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import "../styles/riskAnalyzer.scss";
import {
  FiUser,
  FiBriefcase,
  FiAward,
  FiSmile,
  FiRefreshCw,
  FiZap,
  FiCheckCircle,
  FiAlertTriangle,
  FiClock,
  FiTarget,
  FiShield,
  FiDollarSign,
  FiMoon,
  FiFrown,
  FiThumbsDown,
  FiHeart,
  FiTrendingUp,
  FiUserPlus,
  FiActivity,
  FiCompass,
} from 'react-icons/fi'
import { predictEmployeeRisk } from '../services/api.js'

// ---------------------------------------------------------------------------
// Form field configuration
// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// Form field configuration
// ---------------------------------------------------------------------------
const INITIAL_FORM = {
  // Numerical Features
  age: "",
  yearsAtCompany: "",
  monthlyIncome: "",
  numberOfPromotions: "",
  distanceFromHome: "",
  numberOfDependents: "",
  companyTenure: "",

  // Categorical Features
  gender: "",
  jobRole: "",
  workLifeBalance: "",
  jobSatisfaction: "",
  performanceRating: "",
  overtime: "",
  educationLevel: "",
  maritalStatus: "",
  jobLevel: "",
  companySize: "",
  remoteWork: "",
  leadershipOpportunities: "",
  innovationOpportunities: "",
  companyReputation: "",
  employeeRecognition: "",
}

const RISK_FACTOR_ICONS = {
  'Low Salary': FiDollarSign,
  'High Overtime': FiMoon,
  'Poor Work-Life Balance': FiFrown,
  'Low Job Satisfaction': FiThumbsDown,
  'Poor Recognition': FiHeart,
  'Limited Career Growth': FiTrendingUp,
  'Long Commute': FiCompass,
  default: FiAlertTriangle,
}

const RECOMMENDATION_ICONS = {
  'Improve Work-Life Balance': FiHeart,
  'Increase Recognition': FiAward,
  'Salary Review': FiDollarSign,
  'Career Growth': FiTrendingUp,
  'Leadership Training': FiUserPlus,
  'Employee Wellness': FiActivity,
  default: FiCheckCircle,
}

function FormSection({ icon: Icon, title, children }) {
  return (
    <div className="form-section card-surface">
      <div className="form-section__header">
        <span className="form-section__icon">
          <Icon size={17} />
        </span>
        <h5>{title}</h5>
      </div>
      <div className="form-section__grid">{children}</div>
    </div>
  )
}

function Field({ label, children, span }) {
  return (
    <div className={`form-field ${span ? 'form-field--span-2' : ''}`}>
      <label>{label}</label>
      {children}
    </div>
  )
}

function RiskGauge({ riskScore, riskLevel }) {
  const clamped = Math.max(0, Math.min(100, riskScore))
  const angle = -90 + (clamped / 100) * 180
  const toneMap = {
    Low: '#16B8A6',
    Medium: '#F5A524',
    High: '#EF4444',
  }
  const color = toneMap[riskLevel] || '#2454FF'

  return (
    <div className="risk-gauge">
      <svg viewBox="0 0 200 120" className="risk-gauge__svg">
        <path
          d="M 15 105 A 85 85 0 0 1 185 105"
          fill="none"
          stroke="#E2E7F0"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M 15 105 A 85 85 0 0 1 185 105"
          fill="none"
          stroke="url(#gaugeGradient)"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={267}
          strokeDashoffset={267 - (267 * clamped) / 100}
          style={{ transition: 'stroke-dashoffset 900ms cubic-bezier(0.4,0,0.2,1)' }}
        />
        <defs>
          <linearGradient id="gaugeGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#16B8A6" />
            <stop offset="50%" stopColor="#F5A524" />
            <stop offset="100%" stopColor="#EF4444" />
          </linearGradient>
        </defs>
        <motion.line
          x1="100"
          y1="105"
          x2="100"
          y2="35"
          stroke="#0F1B3D"
          strokeWidth="3"
          strokeLinecap="round"
          style={{ transformOrigin: '100px 105px' }}
          animate={{ rotate: angle }}
          initial={{ rotate: -90 }}
          transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
        />
        <circle cx="100" cy="105" r="6" fill="#0F1B3D" />
      </svg>
      <p className="risk-gauge__score text-mono" style={{ color }}>
        {clamped.toFixed(0)}
      </p>
      <p className="risk-gauge__label">{riskLevel} Risk</p>
    </div>
  )
}

function RiskAnalyzer() {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  const handleChange = (field) => (e) => {
    const value = e.target.type === 'number' ? Number(e.target.value) : e.target.value
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleReset = () => {
    setFormData(INITIAL_FORM)
    setResult(null)
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const response = await predictEmployeeRisk(formData)
      setResult(response)
    } catch (err) {
      setError(
        err?.message ||
          'Could not reach the prediction service. Make sure the Flask backend is running on port 5000.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="risk-analyzer-page">
      <div className="page-header">
        <div>
          <h1>Employee Risk Analyzer</h1>
          <p>Enter an employee profile to generate a live attrition risk prediction.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="risk-form">
       
        <FormSection icon={FiUser} title="Personal Information">

  <Field label="Age">
    <input
      type="number"
      placeholder="e.g. 30"
    min="18"
    max="65"
      value={formData.age}
      onChange={handleChange("age")}
    />
    
  </Field>

  <Field label="Gender">
    <select
      value={formData.gender}
      onChange={handleChange("gender")}
    >
      <option value="">Select Gender</option>
      <option>Male</option>
      <option>Female</option>
    </select>
  </Field>

  <Field label="Marital Status">
    <select
      value={formData.maritalStatus}
      onChange={handleChange("maritalStatus")}
    >
      <option value="">Select Marital Status</option>
     <option>Divorced</option>
<option>Single</option>
<option>Married</option>
    </select>
  </Field>

  <Field label="Education Level">
    <select
      value={formData.educationLevel}
      onChange={handleChange("educationLevel")}
    >
      <option value="">Select Education Level </option>
     <option>Associate Degree</option>
<option>High School</option>
<option>Bachelor’s Degree</option>
<option>Master’s Degree</option>
<option>PhD</option>
    </select>
  </Field>

  <Field label="Distance From Home (km)">
    <input
      type="number"
      placeholder="e.g. 10"
    min="1"
    max="100"
      value={formData.distanceFromHome}
      onChange={handleChange("distanceFromHome")}
    />
    
  </Field>

  <Field label="Number of Dependents">
    <input
      type="number"
        placeholder="e.g. 2"
    min="0"
    max="10"
      value={formData.numberOfDependents}
      onChange={handleChange("numberOfDependents")}
    />
     
  </Field>

    <Field label="Performance Rating">
    <select
      value={formData.performanceRating}
      onChange={handleChange("performanceRating")}
    >
      <option value="">Select Performance Rating</option>
      <option>Average</option>
<option>Below Average</option>
<option>Low</option>
<option>High</option>
    </select>
  </Field>

</FormSection>

<FormSection icon={FiBriefcase} title="Employment Information">

  <Field label="Years at Company">
    <input
      type="number"
        placeholder="e.g. 5"
    min="0"
    max="40"
      value={formData.yearsAtCompany}
      onChange={handleChange("yearsAtCompany")}
    />
    
  </Field>

  <Field label="Company Tenure">
    <input
      type="number"
       placeholder="e.g. 5"
    min="0"
    max="40"
      value={formData.companyTenure}
      onChange={handleChange("companyTenure")}
    />
   
  </Field>

  <Field label="Monthly Income">
    <input
      type="number"
      placeholder="e.g. 5000"
    min="1000"
    max="50000"
      value={formData.monthlyIncome}
      onChange={handleChange("monthlyIncome")}
    />
    
  </Field>

  <Field label="Number of Promotions">
    <input
      type="number"
        placeholder="e.g. 1"
    min="0"
    max="10"
      value={formData.numberOfPromotions}
      onChange={handleChange("numberOfPromotions")}
    />
   
  </Field>

  <Field label="Job Role">
    <select
      value={formData.jobRole}
      onChange={handleChange("jobRole")}
    >
      <option value="">Select Job Role</option>
     <option>Sales</option>
<option>Finance</option>
<option>Healthcare</option>
<option>Media</option>
<option>Technology</option>
    </select>
  </Field>

  <Field label="Job Level">
    <select
      value={formData.jobLevel}
      onChange={handleChange("jobLevel")}
    >
      <option value="">Select Job Level</option>
     <option>Junior</option>
<option>Mid</option>
<option>Senior</option>
    </select>
  </Field>

  <Field label="Company Size">
    <select
      value={formData.companySize}
      onChange={handleChange("companySize")}
    >
      <option value="">Select Company Size</option>
   <option>Large</option>
<option>Medium</option>
<option>Small</option>
    </select>
  </Field>

  <Field label="Overtime">
    <select
      value={formData.overtime}
      onChange={handleChange("overtime")}
    >
      <option value="">Select Overtime</option>
      <option>No</option>
      <option>Yes</option>
    </select>
  </Field>

  <Field label="Remote Work">
    <select
      value={formData.remoteWork}
      onChange={handleChange("remoteWork")}
    >
      <option value="">Select RemoteWork</option>
      <option>No</option>
      <option>Yes</option>
    </select>
  </Field>

  <Field label="Leadership Opportunities">
    <select
      value={formData.leadershipOpportunities}
      onChange={handleChange("leadershipOpportunities")}
    >
      <option value="">Select Leadership Opportunities</option>
      <option>No</option>
      <option>Yes</option>
    </select>
  </Field>

  <Field label="Innovation Opportunities">
    <select
      value={formData.innovationOpportunities}
      onChange={handleChange("innovationOpportunities")}
    >
      <option value="">Select Innovation Opportunities</option>
      <option>No</option>
      <option>Yes</option>
    </select>
  </Field>

</FormSection>

<FormSection icon={FiSmile} title="Employee Satisfaction">

  <Field label="Work-Life Balance">
    <select
      value={formData.workLifeBalance}
      onChange={handleChange("workLifeBalance")}
    >
       <option value="">Select Work-Life Balance</option>
    <option>Excellent</option>
<option>Poor</option>
<option>Fair</option>
<option>Good</option>
    </select>
  </Field>

  <Field label="Job Satisfaction">
    <select
      value={formData.jobSatisfaction}
      onChange={handleChange("jobSatisfaction")}
    >
       <option value="">Select Job Satisfaction</option>  
     <option>High</option>
<option>Low</option>
<option>Medium</option>
<option>Very High</option>
    </select>
  </Field>

  <Field label="Company Reputation">
    <select
      value={formData.companyReputation}
      onChange={handleChange("companyReputation")}
    >
    <option value="">Select Company Reputation</option>   
     <option>Excellent</option>
<option>Poor</option>
<option>Fair</option>
<option>Good</option>
    </select>
  </Field>

  <Field label="Employee Recognition">
    <select
      value={formData.employeeRecognition}
      onChange={handleChange("employeeRecognition")}
    >
       <option value="">Select Employee Recognition</option>  
        <option>High</option>
<option>Low</option>
<option>Medium</option>
<option>Very High</option>
    </select>
  </Field>

</FormSection>

        <div className="risk-form__actions">
          <button type="submit" className="btn-primary-gradient" disabled={loading}>
            {loading ? (
              <>
                <FiRefreshCw size={16} className="spin-icon" /> Predicting...
              </>
            ) : (
              <>
                <FiZap size={16} /> Predict Risk
              </>
            )}
          </button>
          <button type="button" className="btn-secondary-outline" onClick={handleReset} disabled={loading}>
            <FiRefreshCw size={15} /> Reset
          </button>
        </div>

        {error && (
          <div className="risk-form__error">
            <FiAlertTriangle size={16} /> {error}
          </div>
        )}
      </form>

      <AnimatePresence>
        {result && (
          <motion.section
            className="prediction-report"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="row g-4">
              <div className="col-12 col-lg-5">
                <div className="card-surface report-summary-card">
                  <div
                    className={`report-summary-card__status ${
                      result.prediction === 'Leave' ? 'report-summary-card__status--leave' : 'report-summary-card__status--stay'
                    }`}
                  >
                    {result.prediction === 'Leave' ? (
                      <FiAlertTriangle size={22} />
                    ) : (
                      <FiCheckCircle size={22} />
                    )}
                    <span>
                      {result.prediction === 'Leave' ? 'Employee Likely to Leave' : 'Employee Likely to Stay'}
                    </span>
                  </div>

                  <div className="report-summary-card__metrics">
                    <div>
                      <span className="report-summary-card__metric-label">
                        <FiTarget size={13} /> Probability
                      </span>
                      <span className="report-summary-card__metric-value text-mono">
                        {result.probability.toFixed(1)}%
                      </span>
                    </div>
                    <div>
                      <span className="report-summary-card__metric-label">
                        <FiShield size={13} /> Confidence Score
                      </span>
                      <span className="report-summary-card__metric-value text-mono">
                        {result.confidence.toFixed(1)}%
                      </span>
                    </div>
                    <div>
                      <span className="report-summary-card__metric-label">
                        <FiClock size={13} /> Prediction Time
                      </span>
                      <span className="report-summary-card__metric-value text-mono">
                        {result.predictedAt}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`badge-pill ${
                      result.riskLevel === 'High'
                        ? 'badge-risk-high'
                        : result.riskLevel === 'Medium'
                        ? 'badge-risk-medium'
                        : 'badge-stay'
                    }`}
                  >
                    {result.riskLevel} Risk
                  </span>
                </div>
              </div>

              <div className="col-12 col-lg-7">
                <div className="card-surface report-gauge-card">
                  <h5>Attrition Risk Meter</h5>
                  <RiskGauge riskScore={result.riskScore} riskLevel={result.riskLevel} />
                  <div className="risk-gauge__scale">
                    <span className="risk-gauge__scale-item risk-gauge__scale-item--low">Low</span>
                    <span className="risk-gauge__scale-item risk-gauge__scale-item--medium">Medium</span>
                    <span className="risk-gauge__scale-item risk-gauge__scale-item--high">High</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="report-block">
              <h5>Key Factors Affecting This Prediction</h5>
              <div className="row g-3">
                {result.keyFactors.map((factor) => {
                  const Icon = RISK_FACTOR_ICONS[factor.label] || RISK_FACTOR_ICONS.default
                  return (
                    <div className="col-12 col-sm-6 col-lg-4" key={factor.label}>
                      <div className="factor-card card-surface">
                        <span className="factor-card__icon">
                          <Icon size={18} />
                        </span>
                        <div>
                          <p className="factor-card__label">{factor.label}</p>
                          <p className="factor-card__impact text-mono">Impact: {factor.impact}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="report-block">
              <h5>AI Recommendations</h5>
              <div className="row g-3">
                {result.recommendations.map((rec) => {
                  const Icon = RECOMMENDATION_ICONS[rec] || RECOMMENDATION_ICONS.default
                  return (
                    <div className="col-12 col-sm-6 col-lg-4" key={rec}>
                      <div className="recommendation-card card-surface">
                        <span className="recommendation-card__icon">
                          <Icon size={18} />
                        </span>
                        <p>{rec}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  )
}

export default RiskAnalyzer