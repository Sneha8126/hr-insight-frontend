// frontend/src/pages/Analytics.jsx
import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import "../styles/analytics.scss";
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  RadialLinearScale,
  Tooltip,
  Legend,
} from 'chart.js'
import { Doughnut, Bar } from 'react-chartjs-2'
import {
  FiFilter,
  FiDownload,
  FiTrendingDown,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi'

ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  RadialLinearScale,
  Tooltip,
  Legend
)

// ---------------------------------------------------------------------------
// Sample dataset-derived figures (representative of the training dataset).
// ---------------------------------------------------------------------------
const PALETTE = {
  primary: '#2454FF',
  primaryLight: '#8FA8FF',
 stay:'#8FD9C9',
high:'#F7B7B7',
primary:'#AFC5FF',
info:'#C7C5FF',
  navy: '#0F1B3D',
  grid: 'rgba(15, 27, 61, 0.06)',
};

const baseOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: {
        font: { family: 'Inter', size: 12 },
        color: PALETTE.navy,
        usePointStyle: true,
        padding: 16,
      },
      position: 'bottom',
    },
    tooltip: {
      backgroundColor: '#0F1B3D',
      titleFont: { family: 'Inter', weight: '600' },
      bodyFont: { family: 'Inter' },
      padding: 10,
      cornerRadius: 8,
    },
  },
}

const barGridOptions = {
  ...baseOptions,
  scales: {
    x: { grid: { display: false }, ticks: { font: { family: 'Inter', size: 11 }, color: '#4A5578' } },
    y: { grid: { color: PALETTE.grid }, ticks: { font: { family: 'Inter', size: 11 }, color: '#4A5578' }, beginAtZero: true },
  },
}

function useChartData() {
  return useMemo(
    () => ({
      attrition: {
        labels: ['Stayed', 'Left'],
        datasets: [
          {
            data: [1233, 237],
            backgroundColor: [PALETTE.stay, PALETTE.high],
            borderWidth: 0,
            hoverOffset: 6,
          },
        ],
      },
      department: {
        labels: ['Sales', 'R&D', 'HR', 'Marketing', 'Finance', 'IT'],
        datasets: [
          {
            label: 'Stayed',
            data: [312, 480, 82, 145, 118, 96],
            backgroundColor: PALETTE.stay,
            borderRadius: 6,
          },
          {
            label: 'Left',
            data: [78, 92, 21, 27, 12, 7],
            backgroundColor: PALETTE.high,
            borderRadius: 6,
          },
        ],
      },
      income: {
        labels: ['<2.5k', '2.5k–5k', '5k–7.5k', '7.5k–10k', '10k–15k', '15k+'],
        datasets: [
          {
            label: 'Employees',
            data: [186, 402, 361, 245, 178, 98],
            backgroundColor: PALETTE.primary,
            borderRadius: 6,
          },
        ],
      },
      age: {
        labels: ['18–25', '26–33', '34–41', '42–49', '50–57', '58+'],
        datasets: [
          {
            label: 'Employees',
            data: [168, 421, 388, 260, 165, 68],
            backgroundColor: PALETTE.info,
            borderRadius: 6,
          },
        ],
      },
      jobSatisfaction: {
        labels: ['Low', 'Medium', 'High', 'Very High'],
        datasets: [
          {
            data: [216, 289, 442, 523],
            backgroundColor: [PALETTE.high, PALETTE.medium, PALETTE.primaryLight, PALETTE.stay],
            borderWidth: 0,
            hoverOffset: 6,
          },
        ],
      },
      workLifeBalance: {
        labels: ['Bad', 'Good', 'Better', 'Best'],
        datasets: [
          {
            label: 'Employees',
            data: [80, 344, 893, 153],
            backgroundColor: PALETTE.medium,
            borderRadius: 6,
          },
        ],
      },
      performance: {
        labels: ['Low', 'Good', 'Excellent', 'Outstanding'],
        datasets: [
          {
            data: [0, 0, 1244, 226],
            backgroundColor: [PALETTE.high, PALETTE.medium, PALETTE.primary, PALETTE.stay],
            borderWidth: 0,
            hoverOffset: 6,
          },
        ],
      },
      gender: {
        labels: ['Male', 'Female'],
        datasets: [
          {
            data: [882, 588],
            backgroundColor: [PALETTE.primary, '#EC4899'],
            borderWidth: 0,
            hoverOffset: 6,
          },
        ],
      },
      featureImportance: {
        labels: [
          'Overtime',
          'Monthly Income',
          'Job Satisfaction',
          'Age',
          'Work-Life Balance',
          'Years At Company',
          'Distance From Home',
          'Job Role',
        ],
        datasets: [
          {
            label: 'Importance',
            data: [0.21, 0.17, 0.14, 0.12, 0.11, 0.09, 0.08, 0.06],
            backgroundColor: PALETTE.primary,
            borderRadius: 6,
          },
        ],
      },
     modelComparison: {
  labels: [
    'Logistic Regression',
    'Random Forest',
    'SVM',
    'Decision Tree',
    'Naive Bayes',
    'KNN',
  ],
  datasets: [
    {
      label: 'Accuracy (%)',
      data: [75.01, 74.95, 74.81, 72.47, 72.32, 69.77],
      backgroundColor: '#8FA8FF',
      borderRadius: 8,
    },
    {
      label: 'F1 Score (%)',
      data: [76.28, 76.29, 76.03, 73.19, 72.50, 70.55],
      backgroundColor: '#2454FF',
      borderRadius: 8,
    },
  ],
},
    }),
    []
  )
}

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: (i % 4) * 0.06, duration: 0.45, ease: [0.4, 0, 0.2, 1] },
  }),
}

function ChartCard({ title, subtitle, children, index, wide }) {
  return (
    <motion.div
      className={wide ? 'col-12 col-xl-6' : 'col-12 col-md-6 col-xl-4'}
      custom={index}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-40px' }}
      variants={cardVariants}
    >
      <div className="chart-card card-surface card-surface--hover">
        <div className="chart-card__header">
          <div>
            <h5>{title}</h5>
            {subtitle && <span className="chart-card__subtitle">{subtitle}</span>}
          </div>
        </div>
        <div className="chart-card__body">{children}</div>
      </div>
    </motion.div>
  )
}

function Analytics() {
  const data = useChartData()
  const [department, setDepartment] = useState('all')

  return (
    <div className="analytics-page">
      <div className="page-header">
        <div>
          <h1>Analytics Dashboard</h1>
          <p>Interactive HR analytics dashboard showing employee attrition trends,
feature importance, demographic insights, and model performance..</p>
        </div>
        <div className="page-header__actions">
          <div className="select-filter">
            <FiFilter size={14} />
            <select value={department} onChange={(e) => setDepartment(e.target.value)}>
              <option value="all">All Departments</option>
              <option value="sales">Sales</option>
              <option value="rnd">R&amp;D</option>
              <option value="hr">HR</option>
              <option value="marketing">Marketing</option>
              <option value="finance">Finance</option>
              <option value="it">IT</option>
            </select>
          </div>
          <button type="button" className="btn-secondary-outline btn-sm-outline">
            <FiDownload size={14} /> Export Report
          </button>
        </div>
      </div>

      <div className="row g-3 kpi-strip">
        <div className="col-6 col-md-3">
          <div className="kpi-mini card-surface">
            <FiUsers size={16} className="kpi-mini__icon" />
            <div>
              <p className="kpi-mini__value text-mono">1,470</p>
              <span>Total Employees</span>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="kpi-mini card-surface">
            <FiTrendingDown size={16} className="kpi-mini__icon kpi-mini__icon--high" />
            <div>
              <p className="kpi-mini__value text-mono">16.1%</p>
              <span>Attrition Rate</span>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="kpi-mini card-surface">
            <FiTrendingUp size={16} className="kpi-mini__icon kpi-mini__icon--stay" />
            <div>
              <p className="kpi-mini__value text-mono">83.9%</p>
              <span>Retention Rate</span>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="kpi-mini card-surface">
            <FiUsers size={16} className="kpi-mini__icon" />
            <div>
              <p className="kpi-mini__value text-mono">$6,503</p>
              <span>Avg Monthly Income</span>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4 charts-grid">
        <ChartCard title="Employee Attrition Distribution" subtitle="Stayed vs. Left" index={0}>
          <div className="chart-wrap chart-wrap--donut">
            <Doughnut data={data.attrition} options={{ ...baseOptions, cutout: '72%' }} />
          </div>
        </ChartCard>

        <ChartCard title="Gender Distribution" subtitle="Workforce composition" index={1}>
          <div className="chart-wrap chart-wrap--donut">
            <Doughnut data={data.gender} options={{ ...baseOptions, cutout: '72%' }} />
          </div>
        </ChartCard>

        <ChartCard title="Performance Rating Distribution" subtitle="Latest review cycle" index={2}>
          <div className="chart-wrap chart-wrap--donut">
            <Doughnut data={data.performance} options={{ ...baseOptions, cutout: '72%' }} />
          </div>
        </ChartCard>

        <ChartCard title="Department-wise Attrition" subtitle="Stayed vs. left, by department" index={3} wide>
          <div className="chart-wrap">
            <Bar data={data.department} options={{ ...barGridOptions, scales: { ...barGridOptions.scales, x: { ...barGridOptions.scales.x, stacked: false } } }} />
          </div>
        </ChartCard>

        <ChartCard title="Monthly Income Distribution" subtitle="Employee count by income band" index={4} wide>
          <div className="chart-wrap">
            <Bar data={data.income} options={barGridOptions} />
          </div>
        </ChartCard>

        <ChartCard title="Age Distribution" subtitle="Employee count by age band" index={5}>
          <div className="chart-wrap">
            <Bar data={data.age} options={barGridOptions} />
          </div>
        </ChartCard>

        <ChartCard title="Job Satisfaction Distribution" subtitle="Self-reported satisfaction level" index={6}>
          <div className="chart-wrap chart-wrap--donut">
            <Doughnut data={data.jobSatisfaction} options={{ ...baseOptions, cutout: '68%' }} />
          </div>
        </ChartCard>

        <ChartCard title="Work-Life Balance Distribution" subtitle="Self-reported balance rating" index={7}>
          <div className="chart-wrap">
            <Bar data={data.workLifeBalance} options={barGridOptions} />
          </div>
        </ChartCard>

        <ChartCard title="Feature Importance" subtitle="Top predictors used by the model" index={8} wide>
          <div className="chart-wrap chart-wrap--tall">
            <Bar
              data={data.featureImportance}
              options={{
                ...baseOptions,
                indexAxis: 'y',
                scales: {
                  x: { grid: { color: PALETTE.grid }, ticks: { font: { family: 'Inter', size: 11 } } },
                  y: { grid: { display: false }, ticks: { font: { family: 'Inter', size: 11 } } },
                },
                plugins: { ...baseOptions.plugins, legend: { display: false } },
              }}
            />
          </div>
        </ChartCard>

        <ChartCard title="Model Comparison" subtitle="Accuracy vs. F1 score across trained models" index={9} wide>
          <div className="chart-wrap chart-wrap--tall">
            <Bar data={data.modelComparison} options={barGridOptions} />
          </div>
        </ChartCard>
      </div>
    </div>
  )
}

export default Analytics