import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

/**
 * TRANSFORM INTERCEPTOR
 *
 * Wraps all successful responses in a standard format.
 *
 * Raw response: { id: 1, name: 'John' }
 * Wrapped response: {
 *   success: true,
 *   data: { id: 1, name: 'John' },
 *   timestamp: '2024-01-15T10:30:00.000Z'
 * }
 *
 * Benefits:
 * - Consistent response structure
 * - Easy for frontend to check success
 * - Includes metadata (timestamp)
 * - Can add pagination info, request ID, etc.
 */

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  timestamp: string;
  requestId?: string;
}

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<
  T,
  ApiResponse<T>
> {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<ApiResponse<T>> {
    return next.handle().pipe(
      map((data) => ({
        success: true,
        data,
        timestamp: new Date().toISOString(),
      })),
    );
  }
}
