import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './strategies/jwt.strategy';
import { ConfigModule } from '@nestjs/config'; // 🔹

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // 🔹 adiciona o ConfigModule
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET || 'minhaChaveSuperSecreta',
      signOptions: { expiresIn: '1h' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, PrismaService, JwtStrategy],
  exports: [JwtModule, JwtStrategy],
})
export class AuthModule {}
