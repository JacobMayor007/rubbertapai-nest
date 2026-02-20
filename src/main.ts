import { NestFactory } from '@nestjs/core';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './app/common/interceptors/http-interceptors.filter';
import { TransformInterceptor } from './app/common/interceptors/transform.interceptor';
import helmet from 'helmet';
import compression from 'compression';

/**
 * MAIN APPLICATION BOOTSTRAP
 *
 * This is the entry point of our NestJS application.
 * In production, we configure:
 * - Security middleware (helmet)
 * - Compression for responses
 * - Global validation pipes
 * - Exception filters
 * - Interceptors for logging and response transformation
 * - API versioning
 * - Swagger documentation
 * - CORS for frontend integration
 */
async function bootstrap() {
  // Create the NestJS application instance
  const app = await NestFactory.create(AppModule, {
    // In production, you might want to disable detailed error messages
    logger: ['error', 'warn', 'log', 'debug', 'verbose'],
  });

  // Get configuration service to access environment variables
  const configService = app.get(ConfigService);

  /**
   * SECURITY: Helmet helps secure Express apps by setting various HTTP headers
   * This protects against well-known web vulnerabilities
   */
  app.use(helmet());

  /**
   * PERFORMANCE: Compress all responses to reduce bandwidth
   * Critical for production to improve response times
   */
  app.use(compression());

  /**
   * CORS: Enable Cross-Origin Resource Sharing
   * Allows your frontend (React, Vue, Angular) to communicate with your API
   */
  app.enableCors({
    origin: configService.get('ALLOWED_ORIGINS')?.split(',') || '*',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  });

  /**
   * GLOBAL PREFIX: Add /api prefix to all routes
   * Example: /users becomes /api/users
   * This is a common pattern to separate API routes from other routes
   */
  app.setGlobalPrefix('api');

  /**
   * API VERSIONING: Allow multiple API versions to coexist
   * Critical for backward compatibility when updating APIs
   * Example: /api/v1/users, /api/v2/users
   */
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  /**
   * GLOBAL VALIDATION PIPE
   * Automatically validates all incoming requests against DTOs
   * - transform: Automatically transform payloads to DTO instances
   * - whitelist: Strip properties that don't have decorators
   * - forbidNonWhitelisted: Throw error if non-whitelisted properties exist
   * This prevents malicious data from entering your system
   */
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true, // Transform incoming data to DTO instances
      whitelist: true, // Remove properties not in DTO
      forbidNonWhitelisted: true, // Throw error for extra properties
      transformOptions: {
        enableImplicitConversion: true, // Auto-convert types (string to number, etc.)
      },
    }),
  );

  /**
   * GLOBAL EXCEPTION FILTER
   * Catches all exceptions and formats them consistently
   * This ensures your API always returns predictable error responses
   */
  app.useGlobalFilters(new HttpExceptionFilter());

  /**
   * GLOBAL INTERCEPTORS
   * - LoggingInterceptor: Logs all requests and responses for monitoring
   * - TransformInterceptor: Wraps all responses in a consistent format
   * Professional APIs use interceptors for cross-cutting concerns
   */

  app.useGlobalInterceptors(new TransformInterceptor());

  /**
   * SWAGGER/OpenAPI DOCUMENTATION
   * Auto-generates interactive API documentation
   * Accessible at /api/docs in the browser
   * Essential for frontend developers and API consumers
   */

  const config = new DocumentBuilder()
    .setTitle('E-Commerce API')
    .setDescription('Production-grade e-commerce order management API')
    .setVersion('1.0')
    .addTag('orders', 'Order management endpoints')
    .addTag('users', 'User management endpoints')
    .addTag('products', 'Product catalog endpoints')
    .addBearerAuth() // Add JWT authentication to Swagger
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  // Get port from environment or use default
  const port = configService.get<number>('PORT') || 3000;

  await app.listen(port);

  console.log(`🚀 Application is running on: http://localhost:${port}`);
  console.log(`📚 Swagger documentation: http://localhost:${port}/api/docs`);
}

bootstrap();
