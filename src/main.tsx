import React from 'react'
import * as ReactDOMClient from 'react-dom/client'
import singleSpaReact from 'single-spa-react'
import { AppRoot } from './App'

// Single-spa lifecycle functions
// The props passed from single-spa will be forwarded to AppRoot as config
const lifecycles = singleSpaReact({
  React,
  ReactDOMClient,
  rootComponent: AppRoot, // AppRoot accepts config parameter
  errorBoundary(err, info, props) {
    // Custom error boundary for single-spa
    console.error('Single-spa error boundary:', err, info, props)
    return (
      <div style={{ padding: '20px', color: 'red' }}>
        <h2>Application Error</h2>
        <p>{err?.message || 'Unknown error'}</p>
      </div>
    )
  },
})

// Export single-spa lifecycle functions
// This file is only loaded when single-spa is present (see index.html)
export const { bootstrap, mount, unmount } = lifecycles
