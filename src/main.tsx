import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/chakra-petch/latin-500.css'
import '@fontsource/chakra-petch/latin-600.css'
import '@fontsource/chakra-petch/latin-700.css'
import '@fontsource-variable/inter/wght.css'
import '@fontsource-variable/jetbrains-mono/wght.css'
import '@fontsource-variable/noto-sans-devanagari/wght.css'
import { App } from './App'
import './styles.css'
import './india.css'

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
