import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles-decorator';

/**
 * ROLES GUARD
 *
 * Authorization guard that checks if user has required roles.
 * This is different from authentication (JwtAuthGuard):
 *
 * Authentication: Who are you? (verify identity)
 * Authorization: What can you do? (check permissions)
 *
 * Usage:
 * @UseGuards(JwtAuthGuard, RolesGuard)
 * @Roles('admin', 'manager')
 * updateOrder() { ... }
 *
 * Professional RBAC (Role-Based Access Control) patterns:
 * - Separate authentication from authorization
 * - Use declarative approach (@Roles decorator)
 * - Fail closed (deny by default)
 * - Log authorization failures
 * - Consider more granular permissions in large apps
 */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    /**
     * STEP 1: Get required roles from @Roles() decorator
     * Reflector reads metadata attached by decorators
     */
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(
      ROLES_KEY,
      [
        context.getHandler(), // Method level (@Roles on specific endpoint)
        context.getClass(), // Class level (@Roles on entire controller)
      ],
    );

    /**
     * If no @Roles decorator, allow access
     * This makes the guard opt-in per route
     */
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    /**
     * STEP 2: Get user from request
     * User was attached by JwtAuthGuard
     */
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    /**
     * If no user (shouldn't happen if JwtAuthGuard ran first)
     */
    if (!user) {
      throw new ForbiddenException('No user found in request');
    }

    /**
     * STEP 3: Check if user has any of the required roles
     * User needs at least ONE of the specified roles
     */
    const hasRole = requiredRoles.some((role) => user.roles?.includes(role));

    if (!hasRole) {
      throw new ForbiddenException(
        `User does not have required role. Required: ${requiredRoles.join(', ')}`,
      );
    }

    /**
     * User has required role - allow access
     */
    return true;
  }
}

/**
 * PERMISSIONS GUARD (Advanced)
 *
 * More granular than roles - checks specific permissions
 * Example: 'orders:create', 'orders:update', 'users:delete'
 *
 * This is more flexible than role-based access
 */
@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredPermissions = this.reflector.get<string[]>(
      'permissions',
      context.getHandler(),
    );

    if (!requiredPermissions) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user) {
      throw new ForbiddenException('No user found');
    }

    /**
     * Check if user has all required permissions
     * In production, permissions come from database
     */
    const hasAllPermissions = requiredPermissions.every((permission) =>
      user.permissions?.includes(permission),
    );

    if (!hasAllPermissions) {
      throw new ForbiddenException(
        `Missing required permissions: ${requiredPermissions.join(', ')}`,
      );
    }

    return true;
  }
}

/**
 * OWNERSHIP GUARD
 *
 * Checks if user owns the resource they're trying to access
 * Example: Users can only edit their own profile
 */
@Injectable()
export class OwnershipGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    const params = request.params;

    /**
     * Check if resource belongs to user
     * Example: /users/:id should only be accessible by user with that ID
     * (unless they're an admin)
     */
    if (user.roles?.includes('admin')) {
      return true; // Admins can access everything
    }

    /**
     * Check ownership
     * This is simplified - in production, you'd fetch the resource
     * and check ownership
     */
    if (params.userId && params.userId !== user.id) {
      throw new ForbiddenException('You can only access your own resources');
    }

    return true;
  }
}
