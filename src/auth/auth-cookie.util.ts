import type { CookieOptions } from 'express';

export const AUTH_COOKIE_NAME = process.env.AUTH_COOKIE_NAME || 'access_token';

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

function isCookieSecure(): boolean {
  if (process.env.COOKIE_SECURE !== undefined) {
    return process.env.COOKIE_SECURE === 'true';
  }
  return process.env.NODE_ENV === 'production';
}

export function getAuthCookieOptions(): CookieOptions {
  const domain = process.env.COOKIE_DOMAIN || undefined;
  return {
    httpOnly: true,
    secure: isCookieSecure(),
    sameSite: 'lax',
    path: '/',
    maxAge: SEVEN_DAYS_MS,
    ...(domain ? { domain } : {}),
  };
}

export function getClearAuthCookieOptions(): CookieOptions {
  const domain = process.env.COOKIE_DOMAIN || undefined;
  return {
    httpOnly: true,
    secure: isCookieSecure(),
    sameSite: 'lax',
    path: '/',
    ...(domain ? { domain } : {}),
  };
}
