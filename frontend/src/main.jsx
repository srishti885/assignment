import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { AuthProvider } from './context/AuthContext' // Import check karo

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* AuthProvider sabse upar hona chahiye */}
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>,
)