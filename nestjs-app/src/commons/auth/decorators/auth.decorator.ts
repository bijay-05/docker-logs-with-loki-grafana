import {
  applyDecorators,
  createParamDecorator,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { ExecutionContextHost } from '@nestjs/core/helpers/execution-context-host';

export function JwtProtected() {
  const decorators: any[] = [JwtAuthGuard];

  return applyDecorators(UseGuards(...decorators));
}

export function TenantUserProtected() {
  const decorators: any[] = [JwtAuthGuard];

  return applyDecorators(UseGuards(...decorators));
}

export const GetUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContextHost) => {
    const request = ctx.switchToHttp().getRequest();

    return request.__user;
  },
);

export const GetActiveTenant = createParamDecorator(
  (data: unknown, ctx: ExecutionContextHost) => {
    const request = ctx.switchToHttp().getRequest();

    return request.__tenant;
  },
);
