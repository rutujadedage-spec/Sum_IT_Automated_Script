export const ROUTES = {
  welcome: '/welcome',
  login: '/login',
  apps: '/apps',
} as const;

export const API_ENDPOINTS = {
  login: '/api/v1/auth/login',
  refresh: '/api/v1/auth/refresh',
} as const;
