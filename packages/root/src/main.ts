import { registerApplication, start } from 'single-spa'

// Register the React MFE Boilerplate microfrontend
registerApplication({
  name: '@react-mfe-boilerplate',
  app: async () => {
    // Load from the built MFE via middleware (served from ../dist)
    // Built as SystemJS format
    const moduleUrl = '/mfe/main.js'

    console.log(`Loading MFE from: ${moduleUrl}`)

    try {
      // SystemJS format - use System.import() or SystemJS.import()
      if (typeof System !== 'undefined' && System.import) {
        const module = await System.import(moduleUrl)
        console.log('MFE loaded successfully via SystemJS:', module)
        return module
      } else {
        // Fallback to dynamic import if SystemJS is not available
        const module = await import(/* @vite-ignore */ moduleUrl)
        console.log('MFE loaded successfully via dynamic import:', module)
        return module
      }
    } catch (error) {
      console.error('Failed to load MFE:', error)
      console.error('Make sure:')
      console.error('1. Built the MFE: cd ../react-mfe-boilerplate && npm run build')
      console.error('2. SystemJS is loaded in the root app (for SystemJS format)')
      console.error('3. Restarted root (it auto-copies on start)')
      throw error
    }
  },
  activeWhen: () => {
    // Activate for all routes
    return true
  },
  // Pass custom props/config to the MFE
  // These props will be forwarded to AppRoot as the config parameter
  customProps: {
    // Example: hydrate countAtom with initial value of 42
    count: 42,
    // You can also pass initialAtomValues for more complex hydration:
    // initialAtomValues: [[someAtom, someValue], [anotherAtom, anotherValue]]
  },
})

// Start single-spa
start({
  urlRerouteOnly: true,
})

console.log('Single-spa root loaded')
