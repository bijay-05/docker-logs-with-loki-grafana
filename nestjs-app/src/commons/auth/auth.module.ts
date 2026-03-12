import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtAuthStrategy } from './strategies/jwt.strategy';

@Module({
  imports: [JwtModule, PassportModule],
  providers: [JwtAuthStrategy],
})
export class AuthModule {}
