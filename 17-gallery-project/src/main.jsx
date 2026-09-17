// main.jsx - the starting point (entry file) of the app
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Find the <div id="root"> element in index.html and attach React to it
createRoot(document.getElementById('root')).render(
  
    // Render the App component - the whole gallery lives inside it
    <App />

)
