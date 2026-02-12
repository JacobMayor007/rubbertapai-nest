import {
  createParamDecorator,
  ExecutionContext,
  SetMetadata,
} from '@nestjs/common';

/**
 * CUSTOM DECORATORS
 *
 * Decorators make your code cleaner and more declarative.
 * They encapsulate common patterns and reduce boilerplate.
 *
 * Benefits:
 * - Reusability
 * - Type safety
 * - Self-documenting code
 * - Separation of concerns
 */

/**
 * @CurrentUser() DECORATOR
 *
 * Extracts user from request object
 *
 * Before:
 * async getProfile(@Request() req) {
 *   const user = req.user;
 * }
 *
 * After:
 * async getProfile(@CurrentUser() user) {
 *   // use user directly
 * }
 */
export const CurrentUser = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;

    /**
     * If 'data' parameter is provided, return specific property
     * Example: @CurrentUser('id') returns user.id
     */
    return data ? user?.[data] : user;
  },
);

/**
 * Usage examples:
 *
 * @Get('profile')
 * getProfile(@CurrentUser() user: User) {
 *   return user;
 * }
 *
 * @Get('orders')
 * getOrders(@CurrentUser('id') userId: string) {
 *   return this.ordersService.findByUserId(userId);
 * }
 */

/**
 * @Roles() DECORATOR
 *
 * Marks routes as requiring specific roles
 * Used with RolesGuard
 */
export const ROLES_KEY = 'roles';
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);

/**
 * Usage:
 *
 * @Roles('admin', 'manager')
 * @Delete(':id')
 * deleteUser(@Param('id') id: string) {
 *   return this.usersService.delete(id);
 * }
 */

/**
 * @Permissions() DECORATOR
 *
 * For more granular permission checking
 */
export const PERMISSIONS_KEY = 'permissions';
export const Permissions = (...permissions: string[]) =>
  SetMetadata(PERMISSIONS_KEY, permissions);

/**
 * Usage:
 *
 * @Permissions('orders:delete', 'orders:refund')
 * @Delete(':id')
 * deleteOrder(@Param('id') id: string) {
 *   return this.ordersService.delete(id);
 * }
 */

/**
 * @Public() DECORATOR
 *
 * Marks routes as public (skip authentication)
 * Useful when you have global guards
 */
export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);

/**
 * Usage:
 *
 * @Public()
 * @Post('login')
 * login(@Body() loginDto: LoginDto) {
 *   return this.authService.login(loginDto);
 * }
 */

/**
 * @ApiKeyRequired() DECORATOR
 *
 * Marks routes as requiring API key instead of JWT
 */
export const API_KEY_REQUIRED = 'apiKeyRequired';
export const ApiKeyRequired = () => SetMetadata(API_KEY_REQUIRED, true);

/**
 * @RealIP() DECORATOR
 *
 * Gets the real IP address, accounting for proxies
 * Useful for rate limiting, logging, geo-location
 */
export const RealIP = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();

    /**
     * Check various headers for real IP
     * Order matters: most reliable first
     */
    return (
      request.headers['x-real-ip'] ||
      request.headers['x-forwarded-for']?.split(',')[0] ||
      request.connection.remoteAddress ||
      request.ip
    );
  },
);

/**
 * @UserAgent() DECORATOR
 *
 * Extracts user agent string
 * Useful for analytics, device detection
 */
export const UserAgent = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.headers['user-agent'];
  },
);

/**
 * @Timeout() DECORATOR
 *
 * Set custom timeout for specific routes
 */
export const TIMEOUT_KEY = 'timeout';
export const Timeout = (ms: number) => SetMetadata(TIMEOUT_KEY, ms);

/**
 * Usage:
 *
 * @Timeout(60000) // 60 seconds
 * @Post('process-large-file')
 * processFile(@UploadedFile() file: Express.Multer.File) {
 *   return this.fileService.process(file);
 * }
 */

/**
 * @ApiVersion() DECORATOR
 *
 * Custom versioning decorator if needed
 */
export const API_VERSION_KEY = 'apiVersion';
export const ApiVersion = (version: string) =>
  SetMetadata(API_VERSION_KEY, version);

/**
 * USAGE EXAMPLE - Real-world controller
 *
 * @Controller('orders')
 * @UseGuards(JwtAuthGuard, RolesGuard)
 * export class OrdersController {
 *
 *   @Get('my-orders')
 *   getMyOrders(
 *     @CurrentUser('id') userId: string,
 *     @RealIP() ip: string,
 *     @UserAgent() userAgent: string,
 *   ) {
 *     this.logger.log(`User ${userId} from ${ip} accessing orders`);
 *     return this.ordersService.findByUserId(userId);
 *   }
 *
 *   @Roles('admin')
 *   @Delete(':id')
 *   deleteOrder(@Param('id') id: string) {
 *     return this.ordersService.delete(id);
 *   }
 *
 *   @Public()
 *   @Get('track/:orderNumber')
 *   trackOrder(@Param('orderNumber') orderNumber: string) {
 *     return this.ordersService.trackOrder(orderNumber);
 *   }
 * }
 */
