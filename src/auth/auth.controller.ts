/* eslint-disable prettier/prettier */
import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { SignInDTO, SignUpDTO } from './dtos/auth';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './guards/jwt-auth-guard'; // 🔹 se você criar o guard
import type { Request } from 'express';

interface JwtPayload {
  sub: number;    // user id
  email: string;
}


@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  // ----------------------------
  // SIGNUP
  // ----------------------------
  @Post('signup')
  async signup(@Body() body: SignUpDTO) {
    console.log({ body });

    // 🔹 Retorna id, email, name, accessToken e refreshToken
    const result = await this.authService.signup(body);

    return result;
  }

  // ----------------------------
  // SIGNIN
  // ----------------------------
  @Post('signin')
  async signin(@Body() body: SignInDTO) {
    console.log({ body });

    // 🔹 Retorna id, email, name, accessToken e refreshToken
    const result = await this.authService.signin(body);

    return result;
  }

  // ----------------------------
  // REFRESH TOKEN
  // ----------------------------
  @Post('refresh')
  async refresh(@Body('userId') userId: number, @Body('refreshToken') refreshToken: string) {
    // 🔹 Retorna um novo accessToken
    const result = await this.authService.refreshToken(userId, refreshToken);

    return result;
  }

  // ----------------------------
  // LOGOUT
  // ----------------------------
  @Post('logout')
  @UseGuards(JwtAuthGuard)
  async logout(@Req() req: Request & { user: JwtPayload }) {
    const userId = req.user.sub;
    await this.authService.logout(userId);
    return { message: 'Logged out successfully' };
  }
}
