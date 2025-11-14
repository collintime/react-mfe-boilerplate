/// <reference types="vite/client" />

// Extend Vite's ImportMetaEnv to include your custom environment variables
interface ImportMetaEnv {
  // Add your custom VITE_* environment variables here
  // They will be available via import.meta.env.VITE_*
  readonly VITE_API_URL?: string
  readonly VITE_INITIAL_COUNT?: string
  readonly VITE_ENABLE_FEATURE_X?: string
  // Add more as needed...
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

