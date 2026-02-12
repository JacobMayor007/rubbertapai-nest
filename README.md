<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).

# Production-Grade NestJS Application

This is a real-world example of how professional software engineers structure and build NestJS applications for production use.

## 🏗️ Architecture Overview

This project demonstrates a **modular, scalable architecture** used in production e-commerce systems.

```
src/
├── app/                        # Feature modules (business domains)
│   ├── orders/                 # Order management domain
│   │   ├── dto/                # Data Transfer Objects (input/output validation)
│   │   ├── entities/           # Database models (TypeORM entities)
│   │   ├── orders.controller.ts # HTTP endpoints
│   │   ├── orders.service.ts   # Business logic
│   │   └── orders.module.ts    # Module configuration
│   ├── products/               # Product catalog domain
│   └── users/                  # User management domain
├── common/                     # Shared utilities across the app
│   ├── filters/                # Exception filters (error handling)
│   ├── interceptors/           # Request/response transformation
│   ├── guards/                 # Authentication & authorization
│   └── decorators/             # Custom decorators
├── config/                     # Configuration files
├── main.ts                     # Application entry point
└── app.module.ts               # Root module
```

## 🎯 Why This Structure?

### 1. **Separation of Concerns**

Each layer has a specific responsibility:

- **Controllers**: Handle HTTP requests/responses
- **Services**: Contain business logic
- **Entities**: Define database schema
- **DTOs**: Validate input/output data
- **Guards**: Handle authentication/authorization
- **Filters**: Handle errors consistently

### 2. **Modularity**

Features are isolated in modules:

- Easy to test independently
- Teams can work on different modules
- Can be extracted to microservices later
- Reusable across projects

### 3. **Scalability**

As your app grows:

- Add new modules without touching existing code
- Clear boundaries between features
- Easy to find and modify code
- Performance optimizations per module

## 🔑 Key Production Patterns

### 1. **Environment Configuration**

```typescript
// Never hardcode secrets!
ConfigModule.forRoot({
  envFilePath: `.env.${process.env.NODE_ENV}`,
  load: [databaseConfig, appConfig],
});
```

**Why?**

- Different configs for dev/staging/production
- Secrets never in code
- Easy to change without redeploying

### 2. **Validation Pipeline**

```typescript
app.useGlobalPipes(
  new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
  }),
);
```

**Why?**

- Automatic input validation
- Prevents malicious data
- Type safety
- Clear error messages

### 3. **Global Exception Filter**

```typescript
app.useGlobalFilters(new HttpExceptionFilter());
```

**Why?**

- Consistent error responses
- Hide sensitive errors from users
- Log errors for debugging
- Better user experience

### 4. **Authentication & Authorization**

```typescript
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
async deleteOrder() { }
```

**Why?**

- Secure endpoints
- Role-based access control
- Declarative security
- Easy to audit permissions

### 5. **Database Relationships**

```typescript
@ManyToOne(() => User, user => user.orders)
user: User;

@OneToMany(() => OrderItem, item => item.order)
orderItems: OrderItem[];
```

**Why?**

- Automatic relationship loading
- Type-safe queries
- Database integrity
- Clean data model

### 6. **Business Logic in Services**

```typescript
async create(dto: CreateOrderDto) {
  // 1. Validate products exist
  // 2. Check stock
  // 3. Calculate totals
  // 4. Create order
  // 5. Update inventory
  // 6. Send notifications
}
```

**Why?**

- Reusable logic
- Easy to test
- Transaction management
- Clear business rules

### 7. **DTOs for Validation**

```typescript
export class CreateOrderDto {
  @IsNotEmpty()
  @IsUUID()
  userId: string;

  @IsArray()
  @ValidateNested()
  items: CreateOrderItemDto[];
}
```

**Why?**

- Automatic validation
- Type safety
- API documentation
- Security (whitelist properties)

### 8. **Swagger Documentation**

```typescript
@ApiOperation({ summary: 'Create order' })
@ApiResponse({ status: 201, type: OrderResponseDto })
async create() { }
```

**Why?**

- Auto-generated API docs
- Frontend knows API contract
- Easy testing
- Interactive API explorer

## 🚀 How Professionals Use This

### Order Creation Flow

```
1. POST /api/v1/orders
   ↓
2. JwtAuthGuard validates token
   ↓
3. ValidationPipe validates CreateOrderDto
   ↓
4. OrdersController.create() receives validated data
   ↓
5. OrdersService.create() executes business logic:
   - Validates products exist
   - Checks stock availability
   - Creates order with items
   - Calculates totals
   - Updates inventory
   ↓
6. TransformInterceptor wraps response
   ↓
7. LoggingInterceptor logs request
   ↓
8. Client receives formatted response
```

### Error Handling Flow

```
1. Error thrown (e.g., product not found)
   ↓
2. HttpExceptionFilter catches error
   ↓
3. Filter formats error consistently
   ↓
4. Logs error with details
   ↓
5. Returns user-friendly message
```

## 📦 Real-World Features

### 1. **Order Management**

- Create orders with multiple items
- Validate inventory before order
- Calculate totals (subtotal, tax, shipping)
- Track order status
- Cancel orders and restore inventory
- Filter and paginate orders

### 2. **Security**

- JWT authentication
- Role-based access control
- Rate limiting
- Input validation
- SQL injection prevention
- XSS protection (Helmet)

### 3. **Performance**

- Database connection pooling
- Query optimization
- Response compression
- Caching (when needed)
- Pagination

### 4. **Monitoring**

- Request/response logging
- Error tracking
- Performance timing
- Audit trails

### 5. **Data Integrity**

- Database transactions
- Foreign key constraints
- Validation at multiple layers
- Soft deletes

## 🛠️ Environment Setup

### Required Environment Variables

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your-password
DB_NAME=ecommerce_db

# Application
NODE_ENV=development
PORT=3000
ALLOWED_ORIGINS=http://localhost:3000

# Security
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=1d

# Rate Limiting
THROTTLE_TTL=60
THROTTLE_LIMIT=10
```

## 🧪 Testing Strategy

### Unit Tests

```typescript
describe('OrdersService', () => {
  it('should create order with valid items', async () => {
    // Test business logic in isolation
  });

  it('should throw error for insufficient stock', async () => {
    // Test error cases
  });
});
```

### Integration Tests

```typescript
describe('OrdersController (e2e)', () => {
  it('POST /orders should create order', () => {
    return request(app).post('/api/v1/orders').send(createOrderDto).expect(201);
  });
});
```

## 📈 Scaling Strategies

### 1. **Horizontal Scaling**

- Stateless design (no server-side sessions)
- JWT tokens (no session store needed)
- Database connection pooling

### 2. **Microservices Migration**

- Each module can become a microservice
- Clear boundaries already defined
- Shared models in separate package

### 3. **Caching Layer**

- Redis for frequently accessed data
- Cache invalidation on updates
- Reduce database load

### 4. **Message Queues**

- Bull/BullMQ for async tasks
- Email sending
- Report generation
- Order processing

## 🔐 Security Best Practices

1. **Never store plain text passwords** → Use bcrypt
2. **Validate all input** → Use DTOs with class-validator
3. **Use HTTPS in production** → Enforce SSL
4. **Implement rate limiting** → Prevent abuse
5. **Keep dependencies updated** → Security patches
6. **Use environment variables** → Never commit secrets
7. **Implement CORS properly** → Restrict origins
8. **Log security events** → Monitor for attacks
9. **Use helmet** → Security headers
10. **Sanitize error messages** → Don't leak info

## 📚 Key Learnings

### Controllers

- Keep them thin
- Delegate to services
- Handle HTTP concerns only
- Use decorators for clarity

### Services

- All business logic here
- Reusable and testable
- Single responsibility
- Dependency injection

### Entities

- Database schema definition
- Include business methods
- Use proper column types
- Add indexes for performance

### DTOs

- Validate input/output
- Separate create/update DTOs
- Use class-validator
- Auto-generate docs

### Guards

- Authentication vs authorization
- Fail closed (deny by default)
- Use decorators
- Log access attempts

### Interceptors

- Cross-cutting concerns
- Transform responses
- Add logging
- Performance monitoring

### Filters

- Consistent error handling
- User-friendly messages
- Log for debugging
- Hide sensitive info

## 🎓 When to Use What

| Scenario            | Solution             |
| ------------------- | -------------------- |
| HTTP endpoint       | Controller           |
| Business logic      | Service              |
| Database model      | Entity               |
| Input validation    | DTO                  |
| Authentication      | Guard (JwtAuthGuard) |
| Authorization       | Guard (RolesGuard)   |
| Error handling      | Filter               |
| Logging             | Interceptor          |
| Response formatting | Interceptor          |
| Reusable logic      | Decorator            |

## 🚦 Production Checklist

- [ ] Environment variables configured
- [ ] Database migrations (not synchronize!)
- [ ] Logging to external service
- [ ] Error monitoring (Sentry, etc.)
- [ ] Rate limiting enabled
- [ ] HTTPS enforced
- [ ] CORS configured properly
- [ ] Health check endpoint
- [ ] Graceful shutdown
- [ ] Database backups
- [ ] Load balancer ready
- [ ] CI/CD pipeline
- [ ] Documentation updated
- [ ] Security audit done

## 📖 Additional Resources

- [NestJS Documentation](https://docs.nestjs.com)
- [TypeORM Documentation](https://typeorm.io)
- [12-Factor App](https://12factor.net)
- [OWASP Security](https://owasp.org)

## 💡 Pro Tips

1. **Start simple, add complexity as needed**
2. **Write tests from the beginning**
3. **Use TypeScript strictly** (no `any`)
4. **Document your API** (Swagger)
5. **Monitor everything** (logs, metrics)
6. **Plan for failures** (error handling)
7. **Keep modules focused** (single responsibility)
8. **Review code regularly** (refactor)
9. **Update dependencies** (security)
10. **Learn from production** (iterate)

---

This structure has been battle-tested in production e-commerce systems handling thousands of orders daily. It provides a solid foundation that scales from MVP to enterprise.
