import * as ReactDOMClient from 'react-dom/client'
import { AppRoot } from './App'

// Standalone entry point - used when running without single-spa
// This is loaded by index.html when single-spa is not detected
const rootElement = document.getElementById('single-spa-application:@react-mfe-boilerplate')

if (!rootElement) {
  throw new Error('Root element not found')
}

const root = ReactDOMClient.createRoot(rootElement)
// In standalone mode, you can pass config here if needed
// Example: root.render(<AppRoot count={10} />)
root.render(<AppRoot />)

console.log('App mounted in standalone mode')

