/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_DISABLE_SAMPLE_FALLBACK?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
