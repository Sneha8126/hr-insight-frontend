import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'

import 'bootstrap/dist/css/bootstrap.min.css'

import "./styles/global.scss";
import "./styles/design-system.scss";
import "./styles/navbar.scss";
import "./styles/sidebar.scss";
import "./styles/dashboard.scss";
import "./styles/analytics.scss";
import "./styles/riskAnalyzer.scss";
import "./styles/footer.scss";

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
