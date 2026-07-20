// frontend/src/pages/About.jsx
import React from 'react'
import { motion } from 'framer-motion'
import {
  FiTarget,
  FiDatabase,
  FiGitBranch,
  FiLayers,
  FiCompass,
  FiCheck,
  FiServer,
  FiCode,
  FiCpu,
} from 'react-icons/fi'

const DATASET_FIELDS = [
  { group: 'Demographics', items: ['Age', 'Gender', 'Marital Status', 'Distance From Home', 'Education Field'] },
  { group: 'Employment', items: ['Department', 'Job Role', 'Job Level', 'Business Travel', 'Years At Company'] },
  { group: 'Compensation', items: ['Monthly Income', 'Percent Salary Hike', 'Stock Option Level'] },
  { group: 'Satisfaction', items: ['Job Satisfaction', 'Environment Satisfaction', 'Work-Life Balance', 'Job Involvement'] },
]

const WORKFLOW_STEPS = [
  {
    title: 'Data Collection',
    desc: 'Structured employee records are gathered covering demographics, compensation, performance and satisfaction survey data.',
    icon: FiDatabase,
  },
  {
    title: 'Data Cleaning & Preprocessing',
    desc: 'Missing values are handled, categorical fields are encoded, and numerical features are scaled using Scikit-Learn pipelines.',
    icon: FiLayers,
  },
  {
    title: 'Exploratory Data Analysis',
    desc: 'Attrition patterns are analyzed across departments, income bands and satisfaction levels to surface early signal.',
    icon: FiCompass,
  },
  {
    title: 'Model Training',
    desc: 'Five classification algorithms are trained and cross-validated: Logistic Regression, Decision Tree, Random Forest, SVM, and Gradient Boosting.',
    icon: FiCpu,
  },
  {
    title: 'Model Evaluation',
    desc: 'Each model is scored on accuracy, precision, recall, F1 and ROC-AUC against a held-out test set to select the production model.',
    icon: FiTarget,
  },
  {
    title: 'Deployment',
    desc: 'The best-performing model is serialized with Joblib and served through a Flask REST API consumed by the React frontend.',
    icon: FiGitBranch,
  },
]

const TECH_GROUPS = [
  {
    title: 'Frontend',
    icon: FiCode,
    items: ['React (Vite)', 'Bootstrap 5', 'React Router', 'Axios', 'Chart.js', 'React Icons', 'Framer Motion'],
  },
  {
    title: 'Backend',
    icon: FiServer,
    items: ['Python Flask', 'Flask-CORS', 'REST API Architecture'],
  },
  {
    title: 'Machine Learning',
    icon: FiCpu,
    items: ['Scikit-Learn', 'Pandas', 'NumPy', 'Joblib'],
  },
]

const FUTURE_SCOPE = [
  'Integrate live HRIS data sources (Workday, SAP SuccessFactors) via scheduled ingestion pipelines.',
  'Add SHAP-based explainability for per-prediction feature attribution instead of rule-based factors.',
  'Support batch prediction uploads (CSV) for whole-department risk scoring in one pass.',
  'Introduce role-based access control so managers only see their own team\u2019s risk data.',
  'Add model monitoring and automatic retraining triggers when prediction drift is detected.',
  'Expose a webhook/alerting system to notify HR leads when an employee crosses a high-risk threshold.',
]

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: (i % 6) * 0.06, duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  }),
}

function About() {
  return (
    <div className="about-page">
      <div className="page-header">
        <div>
          <h1>About This Project</h1>
          <p>The problem, the data, the workflow, and where this platform goes next.</p>
        </div>
      </div>

      {/* ---------------- Problem Statement ---------------- */}
      <motion.section
        className="card-surface about-section"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-40px' }}
        variants={fadeUp}
      >
        <div className="about-section__header">
          <span className="about-section__icon">
            <FiTarget size={18} />
          </span>
          <h3>Problem Statement</h3>
        </div>
        <p>
          Employee attrition is expensive and often preventable. By the time an employee formally
          resigns, the underlying dissatisfaction — with compensation, workload, recognition, or
          growth opportunities — has usually been building for months. Most HR teams only find out
          after it's too late to act.
        </p>
        <p>
          HR Insight AI addresses this by framing attrition as a supervised classification
          problem: given an employee's profile, predict whether they are likely to stay or leave,
          and surface the specific factors driving that risk so HR teams can intervene early with
          targeted, evidence-based action rather than generic retention programs.
        </p>
      </motion.section>

      {/* ---------------- Dataset Information ---------------- */}
      <motion.section
        className="card-surface about-section"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-40px' }}
        variants={fadeUp}
        custom={1}
      >
        <div className="about-section__header">
          <span className="about-section__icon">
            <FiDatabase size={18} />
          </span>
          <h3>Dataset Information</h3>
        </div>
        <p>
          The model is trained on a structured HR dataset of <strong>1,470 employee records</strong>{' '}
          across <strong>32 features</strong>, spanning demographic, employment, compensation and
          satisfaction dimensions. The target variable is binary: whether the employee left the
          company (<code>Attrition = Yes/No</code>).
        </p>
        <div className="row g-3 dataset-fields-grid">
          {DATASET_FIELDS.map((group) => (
            <div className="col-md-6 col-xl-3" key={group.group}>
              <div className="dataset-field-card">
                <h6>{group.group}</h6>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>
                      <FiCheck size={13} /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* ---------------- ML Workflow ---------------- */}
      <section className="ml-workflow-section">
        <div className="section-heading">
          <h2>Machine Learning Workflow</h2>
          <p>From raw employee records to a live, explainable prediction.</p>
        </div>
        <div className="ml-workflow-timeline">
          {WORKFLOW_STEPS.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                className="ml-workflow-step"
                key={step.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-40px' }}
                variants={fadeUp}
                custom={i}
              >
                <div className="ml-workflow-step__marker">
                  <Icon size={17} />
                </div>
                <div className="ml-workflow-step__content card-surface">
                  <span className="ml-workflow-step__index text-mono">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h5>{step.title}</h5>
                  <p>{step.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* ---------------- Technologies Used ---------------- */}
      <section className="tech-section">
        <div className="section-heading">
          <h2>Technologies Used</h2>
          <p>The full stack powering data, prediction, and presentation.</p>
        </div>
        <div className="row g-4">
          {TECH_GROUPS.map((group, i) => {
            const Icon = group.icon
            return (
              <motion.div
                className="col-md-4"
                key={group.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-40px' }}
                variants={fadeUp}
                custom={i}
              >
                <div className="card-surface tech-card">
                  <span className="tech-card__icon">
                    <Icon size={20} />
                  </span>
                  <h5>{group.title}</h5>
                  <div className="tech-card__tags">
                    {group.items.map((item) => (
                      <span className="tech-tag" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* ---------------- Future Scope ---------------- */}
      <motion.section
        className="card-surface about-section about-section--accent"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-40px' }}
        variants={fadeUp}
      >
        <div className="about-section__header">
          <span className="about-section__icon">
            <FiCompass size={18} />
          </span>
          <h3>Future Scope</h3>
        </div>
        <div className="row g-3">
          {FUTURE_SCOPE.map((item) => (
            <div className="col-md-6" key={item}>
              <div className="future-scope-item">
                <FiCheck size={15} />
                <p>{item}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  )
}

export default About