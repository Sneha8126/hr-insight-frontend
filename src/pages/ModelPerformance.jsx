// frontend/src/pages/ModelPerformance.jsx
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import {
  FiTarget,
  FiCrosshair,
  FiCheckCircle,
  FiActivity,
  FiAward,
  FiGrid,
} from 'react-icons/fi'

import '../styles/modelPerformance.scss'

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend, Filler)

// ---------------------------------------------------------------------------
// Sample evaluation results for the production model (Gradient Boosting),
// derived from a held-out 20% test split (294 employees).
// ---------------------------------------------------------------------------
const CONFUSION_MATRIX = {
  tn: 4152,
  fp: 1516,
  fn: 1463,
  tp: 4789,
}

const OVERALL_METRICS = [
  { label: 'Accuracy', value: 75.01, icon: FiTarget, tone: 'primary' },
  { label: 'Precision', value: 75.96, icon: FiCrosshair, tone: 'info' },
  { label: 'Recall', value: 76.60, icon: FiCheckCircle, tone: 'stay' },
  { label: 'F1 Score', value: 76.28, icon: FiActivity, tone: 'medium' },
]

const CLASSIFICATION_REPORT = [
  {
    label: 'Stay (0)',
    precision: 0.74,
    recall: 0.73,
    f1: 0.74,
    support: 5668,
  },
  {
    label: 'Leave (1)',
    precision: 0.76,
    recall: 0.77,
    f1: 0.76,
    support: 6252,
  },
  {
    label: 'Macro Avg',
    precision: 0.75,
    recall: 0.75,
    f1: 0.75,
    support: 11920,
  },
  {
    label: 'Weighted Avg',
    precision: 0.75,
    recall: 0.75,
    f1: 0.75,
    support: 11920,
  },
]

const MODELS = [
  {
    name: 'Logistic Regression',
    accuracy: 75.01,
    precision: 0.7596,
    recall: 0.7660,
    f1: 0.7628,
    best: true,
  },
  {
    name: 'Random Forest',
    accuracy: 74.95,
    precision: 0.7576,
    recall: 0.7682,
    f1: 0.7629,
    best: false,
  },
  {
    name: 'SVM',
    accuracy: 74.81,
    precision: 0.7588,
    recall: 0.7618,
    f1: 0.7603,
    best: false,
  },
  {
    name: 'Decision Tree',
    accuracy: 72.47,
    precision: 0.7479,
    recall: 0.7166,
    f1: 0.7319,
    best: false,
  },
  {
    name: 'Naive Bayes',
    accuracy: 72.32,
    precision: 0.7568,
    recall: 0.6958,
    f1: 0.7250,
    best: false,
  },
  {
    name: 'K-Nearest Neighbors',
    accuracy: 69.77,
    precision: 0.7215,
    recall: 0.6902,
    f1: 0.7055,
    best: false,
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: (i % 5) * 0.06, duration: 0.45, ease: [0.4, 0, 0.2, 1] },
  }),
}

function MetricCard({ metric, index }) {
  const Icon = metric.icon
  return (
    <motion.div
      className="col-6 col-md-4 col-xl"
      custom={index}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-40px' }}
      variants={fadeUp}
    >
      <div className={`stat-card stat-card--${metric.tone} card-surface card-surface--hover`}>
        <div className="stat-card__icon">
          <Icon size={20} />
        </div>
        <p className="stat-card__value text-mono">{metric.value.toFixed(1)}%</p>
        <p className="stat-card__label">{metric.label}</p>
      </div>
    </motion.div>
  )
}

function ConfusionMatrix({ matrix }) {
  const { tn, fp, fn, tp } = matrix

  return (
    <div className="cm">

      <div className="cm-title">Predicted</div>

     <div className="cm-grid">

  <div></div>
  <div className="cm-col-title">Stay</div>
  <div className="cm-col-title">Leave</div>

  <div className="cm-row-title">Stay</div>

  <div className="cm-box tn">
    <h2>{tn}</h2>
    <h4>True Negative</h4>
  </div>

  <div className="cm-box fp">
    <h2>{fp}</h2>
    <h4>False Positive</h4>
  </div>

  <div className="cm-row-title">Leave</div>

  <div className="cm-box fn">
    <h2>{fn}</h2>
    <h4>False Negative</h4>
  </div>

  <div className="cm-box tp">
    <h2>{tp}</h2>
    <h4>True Positive</h4>
  </div>

</div>

      <div className="cm-footer">
        Evaluated on a held-out test set of {tn + fp + fn + tp} employees.
      </div>

    </div>
  )
}

function ModelPerformance() {
  const [selectedModel, setSelectedModel] = useState('Logistic Regression')


  return (
    <div className="model-performance-page">
      <div className="page-header">
        <div>
          <h1>Model Performance</h1>
          <p>
  Evaluation results for the production Logistic Regression model,
  benchmarked against five alternative classification models.
</p>
        </div>
        <span className="badge-pill badge-stay">
          <FiAward size={12} /> Best Model: Logistic Regression
        </span>
      </div>

      <div className="row g-4 metrics-row">
        {OVERALL_METRICS.map((m, i) => (
          <MetricCard metric={m} index={i} key={m.label} />
        ))}
      </div>

      <div className="row g-4 model-performance-grid">
        <motion.div
          className="col-12"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
          variants={fadeUp}
        >
          <div className="card-surface chart-card">
            <div className="chart-card__header">
              <div>
                <h5>
                  <FiGrid size={16} style={{ marginRight: 6, verticalAlign: -2 }} />
                  Confusion Matrix
                </h5>
                <span className="chart-card__subtitle">Logistic Regression — Test Set</span>
              </div>
            </div>
            <div className="chart-card__body">
              <ConfusionMatrix matrix={CONFUSION_MATRIX} />
            </div>
          </div>
        </motion.div>

 
      </div>

      <motion.div
        className="card-surface classification-report-card"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-40px' }}
        variants={fadeUp}
      >
        <h5>Classification Report</h5>
        <div className="table-responsive">
          <table className="classification-report-table">
            <thead>
              <tr>
                <th>Class</th>
                <th>Precision</th>
                <th>Recall</th>
                <th>F1-Score</th>
                <th>Support</th>
              </tr>
            </thead>
            <tbody>
              {CLASSIFICATION_REPORT.map((row) => (
                <tr key={row.label} className={row.label.includes('Avg') ? 'classification-report-table__avg-row' : ''}>
                  <td>{row.label}</td>
                  <td className="text-mono">{row.precision.toFixed(3)}</td>
                  <td className="text-mono">{row.recall.toFixed(3)}</td>
                  <td className="text-mono">{row.f1.toFixed(3)}</td>
                  <td className="text-mono">{row.support}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      <section className="model-comparison-section">
        <div className="section-heading">
          <h2>Model Comparison</h2>
          <p>Performance comparison of all trained classification models on the Employee Attrition dataset.</p>
        </div>
        <div className="row g-4">
          {MODELS.map((model, i) => (
            <motion.div
              className="col-12 col-md-6 col-xl-4"
              key={model.name}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-40px' }}
              variants={fadeUp}
            >
              <button
                type="button"
                className={`model-card card-surface card-surface--hover ${
                  selectedModel === model.name ? 'model-card--selected' : ''
                } ${model.best ? 'model-card--best' : ''}`}
                onClick={() => setSelectedModel(model.name)}
              >
                {model.best && <span className="model-card__best-tag">Best Model</span>}
                <h5>{model.name}</h5>
                <p className="model-card__accuracy text-mono">
  {model.accuracy.toFixed(2)}%
</p>
                <span className="model-card__accuracy-label">Accuracy</span>
                <div className="model-card__metrics">
                  <div>
                    <span>Precision</span>
                    <span className="text-mono">{(model.precision * 100).toFixed(2)}%</span>
                  </div>
                  <div>
                    <span>Recall</span>
                    <span className="text-mono">{(model.recall * 100).toFixed(2)}%</span>
                  </div>
                  <div>
                    <span>F1</span>
                    <span className="text-mono">{(model.f1 * 100).toFixed(2)}%</span>
                  </div>
                  
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default ModelPerformance