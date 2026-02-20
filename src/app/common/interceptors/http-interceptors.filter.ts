import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
  NestMiddleware,
} from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

/**
 * HTTP EXCEPTION FILTER
 *
 * Global exception filter that catches all HTTP exceptions
 * and formats them consistently.
 *
 * Why use exception filters?
 * 1. Consistent error response format across entire API
 * 2. Hide internal error details from users (security)
 * 3. Log errors for monitoring and debugging
 * 4. Map different error types to appropriate HTTP status codes
 *
 * Production benefits:
 * - Frontend can rely on predictable error structure
 * - Easier to debug issues with detailed logs
 * - Better user experience with helpful error messages
 * - Security: Don't leak stack traces to users
 */
@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception.getStatus();

    /**
     * Extract error details from exception
     * NestJS exceptions can have different response formats
     */
    const exceptionResponse = exception.getResponse();
    const errorMessage =
      typeof exceptionResponse === 'string'
        ? exceptionResponse
        : (exceptionResponse as any).message || 'Internal server error';

    /**
     * STRUCTURED ERROR RESPONSE
     *
     * Professional APIs return errors in a consistent format:
     * {
     *   statusCode: 400,
     *   timestamp: "2024-01-15T10:30:00.000Z",
     *   path: "/api/v1/orders",
     *   method: "POST",
     *   message: "Validation failed",
     *   errors: [...] // Detailed validation errors if available
     * }
     */
    const errorResponse = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
      message: Array.isArray(errorMessage) ? errorMessage : [errorMessage],

      /**
       * Include detailed validation errors if present
       * This comes from class-validator when DTO validation fails
       */
      ...(typeof exceptionResponse === 'object' &&
        'error' in exceptionResponse && {
          error: (exceptionResponse as any).error,
        }),
    };

    /**
     * LOGGING
     *
     * Log different levels based on error severity:
     * - 4xx errors: warn (client errors, might be intentional)
     * - 5xx errors: error (server errors, needs investigation)
     */
    if (status >= 500) {
      // Server errors - log full details
      this.logger.error(
        `${request.method} ${request.url} - ${status}`,
        exception.stack,
      );
    } else if (status >= 400) {
      // Client errors - log warning
      this.logger.warn(
        `${request.method} ${request.url} - ${status}: ${JSON.stringify(errorMessage)}`,
      );
    }

    /**
     * SEND RESPONSE
     * Return formatted error to client
     */
    response.status(status).json(errorResponse);
  }
}

/**
 * ALTERNATIVE: Catch ALL exceptions (not just HTTP)
 *
 * You might also want a filter that catches unexpected errors:
 */
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    /**
     * Determine status code and message
     * If it's an HttpException, use its details
     * Otherwise, it's an unexpected error (500)
     */
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      exception instanceof HttpException
        ? exception.message
        : 'Internal server error';

    /**
     * CRITICAL ERROR LOGGING
     * Log unexpected errors with full stack trace
     */
    if (!(exception instanceof HttpException)) {
      this.logger.error(
        `Unexpected error: ${request.method} ${request.url}`,
        exception instanceof Error ? exception.stack : exception,
      );
    }

    /**
     * ERROR RESPONSE
     *
     * In production, don't send stack traces to users
     * Send generic message for 500 errors
     */
    const errorResponse = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
      message:
        status === HttpStatus.INTERNAL_SERVER_ERROR
          ? 'An unexpected error occurred. Please try again later.'
          : message,

      /**
       * Include error ID for tracking
       * Users can reference this when contacting support
       */
      errorId: this.generateErrorId(),
    };

    response.status(status).json(errorResponse);
  }

  /**
   * Generate unique error ID
   * Useful for correlating user reports with logs
   */
  private generateErrorId(): string {
    return `ERR-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}

export class LoggerMiddleware implements NestMiddleware {
  private logger = new Logger('HTTP');

  use(request: Request, response: Response, next: NextFunction): void {
    const { ip, method, originalUrl } = request;
    const userAgent = request.get('user-agent') || '';

    response.on('finish', () => {
      const { statusCode } = response;
      const contentLength = response.get('content-length');

      this.logger.log(
        `${method} ${originalUrl} ${statusCode} ${contentLength} - ${userAgent} ${ip}`,
      );
    });

    next();
  }
}
