import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import Clarity from '@microsoft/clarity';
// Make sure to add your actual project id instead of "yourProjectId".
const projectId = "xtx2yi424d"

Clarity.init(projectId);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
