export const DEFAULT_PORT = 5000;
export const BOOKS_CATALOG_SERVICE = 'BOOKS_CATALOG_SERVICE'

export const AUTH_SERVICE_URL = process.env.AUTH_SERVICE_URL ?? 'http://localhost:8082';
export const AUTH_SERVICE_REALM = process.env.AUTH_SERVICE_REALM ?? 'books_catalog';
export const AUTH_SERVICE_CLIENT = process.env.AUTH_SERVICE_CLIENT ?? 'springAppClient';