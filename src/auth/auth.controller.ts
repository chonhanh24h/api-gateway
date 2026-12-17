import {
  Controller,
  Get,
  Post,
  Body,
  Inject,
  Res,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import type { Response } from 'express';
import { firstValueFrom } from 'rxjs';
import { LoginDto, RegisterDto, RegisterRequestOtpDto } from './auth.dto';
import { JwtAuthGuard } from './jwt-auth.guard';
import { CurrentUser } from './decorators/current-user.decorator';
import {
  AUTH_COOKIE_NAME,
  getAuthCookieOptions,
  getClearAuthCookieOptions,
} from './auth-cookie.util';

interface LoginServiceResponse {
  access_token?: string;
  user?: Record<string, unknown>;
  error?: string;
}

interface AuthenticatedUser {
  userId: string;
  email: string;
  roles?: string[];
}

@Controller('auth')
export class AuthController {
  constructor(
    @Inject('AUTH_SERVICE') private client: ClientProxy,
    @Inject('USER_SERVICE') private userClient: ClientProxy,
  ) {}

  @Post('login')
  async login(
    @Body() data: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await firstValueFrom<LoginServiceResponse>(
      this.client.send({ cmd: 'login' }, data),
    );

    if (result?.access_token && result?.user) {
      res.cookie(AUTH_COOKIE_NAME, result.access_token, getAuthCookieOptions());
      return { user: result.user };
    }

    return result;
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie(AUTH_COOKIE_NAME, getClearAuthCookieOptions());
    return { message: 'Logged out successfully' };
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  async me(@CurrentUser() currentUser: AuthenticatedUser) {
    try {
      const profile = await firstValueFrom<Record<string, unknown> | null>(
        this.userClient.send({ cmd: 'get_profile' }, currentUser.userId),
      );
      if (profile) {
        return {
          user: {
            ...profile,
            userId: currentUser.userId,
          },
        };
      }
    } catch {
      // Fallback to JWT payload claims if user-service lookup fails
    }

    return { user: currentUser };
  }

  @Post('register')
  register(@Body() data: RegisterDto) {
    return this.client.send({ cmd: 'register' }, data);
  }

  @Post('register/request-otp')
  requestOtp(@Body() data: RegisterRequestOtpDto) {
    return this.client.send({ cmd: 'request-register-otp' }, data);
  }
}
