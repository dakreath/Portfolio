import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// self-hosted fonts, no Google Fonts request. Roboto 700 also covers font-semibold.
import '@fontsource/roboto/latin-400.css'
import '@fontsource/roboto/latin-500.css'
import '@fontsource/roboto/latin-700.css'
import '@fontsource/geist-mono/latin-400.css'
import '@fontsource/geist-mono/latin-500.css'
import '@fontsource/geist-mono/latin-600.css' // bolder labels
import './index.css'

const root = document.getElementById('root')

const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

// built site: #root already has prerendered HTML, so just hydrate it.
// dev: #root is empty, render from scratch.
if (root.hasChildNodes()) {
  ReactDOM.hydrateRoot(root, app)
} else {
  ReactDOM.createRoot(root).render(app)
}
