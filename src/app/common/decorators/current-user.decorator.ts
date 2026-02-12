import { createParamDecorator, ExecutionContext } from '@nestjs/common';

/**
 * CURRENT USER DECORATOR
 *
 * Extracts authenticated user from request
 * Simplifies controller code
 */
export const CurrentUser = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;

    // If property name provided, return that property
    // Otherwise return entire user object
    return data ? user?.[data] : user;
  },
);
