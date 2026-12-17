import { Test, TestingModule } from '@nestjs/testing';
import { of, throwError } from 'rxjs';
import type { Request, Response } from 'express';
import { AuthController } from './auth.controller';
import {
  AUTH_COOKIE_NAME,
  getAuthCookieOptions,
  getClearAuthCookieOptions,
} from './auth-cookie.util';
import { extractJwtFromCookie } from './jwt.strategy';

describe('AuthController (HttpOnly Cookie Auth)', () => {
  let controller: AuthController;
  const mockAuthClient = { send: jest.fn() };
  const mockUserClient = { send: jest.fn() };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        { provide: 'AUTH_SERVICE', useValue: mockAuthClient },
        { provide: 'USER_SERVICE', useValue: mockUserClient },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('sets HttpOnly SameSite=Lax cookie on login and omits access_token from response body', async () => {
    const user = { _id: 'u1', email: 'test@example.com', name: 'Tester' };
    mockAuthClient.send.mockReturnValue(
      of({ access_token: 'jwt-secret-token', user }),
    );

    const cookie = jest.fn();
    const res = {
      cookie,
    } as unknown as Response;

    const result = await controller.login(
      { email: 'test@example.com', password: 'password123' },
      res,
    );

    expect(cookie).toHaveBeenCalledWith(
      AUTH_COOKIE_NAME,
      'jwt-secret-token',
      expect.objectContaining({
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
      }),
    );
    expect(result).toEqual({ user });
    expect(result).not.toHaveProperty('access_token');
  });

  it('does not set cookie when login fails', async () => {
    mockAuthClient.send.mockReturnValue(of({ error: 'Invalid credentials' }));

    const cookie = jest.fn();
    const res = {
      cookie,
    } as unknown as Response;

    const result = await controller.login(
      { email: 'bad@example.com', password: 'wrong' },
      res,
    );

    expect(cookie).not.toHaveBeenCalled();
    expect(result).toEqual({ error: 'Invalid credentials' });
  });

  it('clears the auth cookie on logout', () => {
    const clearCookie = jest.fn();
    const res = {
      clearCookie,
    } as unknown as Response;

    const result = controller.logout(res);

    expect(clearCookie).toHaveBeenCalledWith(
      AUTH_COOKIE_NAME,
      getClearAuthCookieOptions(),
    );
    expect(result).toEqual({ message: 'Logged out successfully' });
  });

  it('returns user profile on GET /auth/me', async () => {
    mockUserClient.send.mockReturnValue(
      of({
        _id: 'u1',
        email: 'test@example.com',
        name: 'Tester',
        phone: '0901234567',
      }),
    );

    const result = await controller.me({
      userId: 'u1',
      email: 'test@example.com',
      roles: [],
    });

    expect(result).toEqual({
      user: {
        _id: 'u1',
        userId: 'u1',
        email: 'test@example.com',
        name: 'Tester',
        phone: '0901234567',
      },
    });
  });

  it('falls back to JWT claims on GET /auth/me if user-service fails', async () => {
    mockUserClient.send.mockReturnValue(
      throwError(() => new Error('USER_SERVICE unavailable')),
    );

    const currentUser = {
      userId: 'u1',
      email: 'test@example.com',
      roles: ['user'],
    };

    const result = await controller.me(currentUser);
    expect(result).toEqual({ user: currentUser });
  });

  it('sets secure=true in production', () => {
    const prevEnv = process.env.NODE_ENV;
    const prevSecure = process.env.COOKIE_SECURE;
    try {
      delete process.env.COOKIE_SECURE;
      process.env.NODE_ENV = 'production';
      expect(getAuthCookieOptions().secure).toBe(true);
    } finally {
      process.env.NODE_ENV = prevEnv;
      if (prevSecure === undefined) {
        delete process.env.COOKIE_SECURE;
      } else {
        process.env.COOKIE_SECURE = prevSecure;
      }
    }
  });

  it('extracts JWT from HttpOnly cookie', () => {
    const req = {
      cookies: { [AUTH_COOKIE_NAME]: 'cookie-jwt-value' },
    } as unknown as Request;
    expect(extractJwtFromCookie(req)).toBe('cookie-jwt-value');
  });
});
