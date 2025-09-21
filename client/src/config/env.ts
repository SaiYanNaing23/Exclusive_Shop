// Environment configuration
export const config = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || "http://localhost:4444",

  // Add other environment variables here
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
} as const;
