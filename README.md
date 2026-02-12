# RubberTapAI - NestJS Backend API

A production-grade NestJS backend for the RubberTapAI application with Appwrite integration for data persistence.

## 🎯 Project Overview

RubberTapAI is a capstone project featuring a scalable Node.js backend built with NestJS and Appwrite. This API manages user authentication, data persistence, and business logic with modern architecture patterns.

## 🏗️ Architecture Overview

```
src/
├── app/                          # Feature modules
│   ├── common/                   # Shared utilities
│   │   ├── decorators/           # Custom decorators (@CurrentUser, @Roles)
│   │   ├── filters/              # Exception handling
│   │   ├── guards/               # Authentication & authorization
│   │   ├── interceptors/         # Request/response transformation
│   │   └── pipes/                # Validation pipes
│   └── user/                     # User management module
│       ├── dto/                  # Data Transfer Objects
│       ├── entities/             # Data models
│       ├── interface/            # TypeScript interfaces
│       ├── users.controller.ts   # HTTP endpoints
│       ├── users.service.ts      # Business logic
│       ├── users.module.ts       # Module configuration
│       └── users.spec.ts         # Unit tests
├── config/                       # Configuration
│   ├── appwrite.module.ts        # Appwrite service module
│   └── appwrite.ts               # Appwrite configuration
├── main.ts                       # Application entry point
└── app.module.ts                 # Root module
```

## 📋 Features

- **User Management**: Create, read, update, delete users
- **Appwrite Integration**: Backend-as-a-service for data persistence
- **Validation**: DTOs with class-validator for input validation
- **Authentication**: Role-based access control
- **Error Handling**: Global exception filters for consistent error responses
- **Request Transformation**: Interceptors for logging and response formatting
- **API Documentation**: Ready for Swagger integration
- **Unit & E2E Tests**: Comprehensive test coverage with Jest

## 🚀 Getting Started

### Prerequisites

- Node.js (v16+)
- npm or yarn
- Appwrite server (self-hosted or Appwrite Cloud)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd rubbertapai-nest

# Install dependencies
npm install
```

### Environment Setup

Create a `.env` file in the root directory:

```env
# Application
NODE_ENV=development
PORT=3000

# Appwrite Configuration
APPWRITE_ENDPOINT=https://your-appwrite-instance.com/v1
APPWRITE_PROJECT_ID=your_project_id
APPWRITE_API_KEY=your_api_key
APPWRITE_DATABASE_ID=your_database_id

# Collections
APPWRITE_USER_COLLECTION_ID=your_user_collection_id
APPWRITE_CHAT_COLLECTION_ID=your_chat_collection_id
APPWRITE_PLOT_COLLECTION_ID=your_plot_collection_id
APPWRITE_PROD_COLLECTION_ID=your_product_collection_id
APPWRITE_TREE_COLLECTION_ID=your_tree_collection_id
APPWRITE_MESS_COLLECTION_ID=your_message_collection_id
APPWRITE_STOR_COLLECTION_ID=your_storage_collection_id
APPWRITE_REPO_COLLECTION_ID=your_report_collection_id
APPWRITE_LEAF_COLLECTION_ID=your_leaf_collection_id
APPWRITE_RATE_FEED_COLLECTION_ID=your_rating_feedback_collection_id
APPWRITE_NOTIF_COLLECTION_ID=your_notification_collection_id
APPWRITE_PAY_COLLECTION_ID=your_payment_collection_id
APPWRITE_ANALYTICS_COLLECTION_ID=your_analytics_collection_id

# API Keys
RUBBERTAPAI_API_KEY=your_api_key
WEATHER_KEY=your_weather_api_key
WEATHER_ENDPOINT=https://weather-api-endpoint.com

# JWT
JWT_SECRET=your_jwt_secret_key
```

## 🏃 Running the Application

```bash
# Development mode
npm run start

# Development with auto-reload
npm run start:dev

# Production mode
npm run start:prod
```

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 📚 User Module

### User Entity

Users have the following properties:

```typescript
interface User {
  $id: string;
  $createdAt?: string;
  email: string;
  fullName: string;
  fName: string;
  lName: string;
  subscription: boolean;
  username: string;
  imageURL: string;
  API_KEY: string;
  notif: boolean;
  pushToken: string;
  weatherAlert: boolean;
  messageAlert: boolean;
  marketAlert: boolean;
}
```

### API Endpoints

#### Create User

```
POST /users
Content-Type: application/json

{
  "email": "user@example.com",
  "fullName": "John Doe",
  "fName": "John",
  "lName": "Doe",
  "subscription": true,
  "username": "johndoe",
  "imageURL": "https://...",
  "API_KEY": "key123",
  "notif": true,
  "pushToken": "token123",
  "weatherAlert": true,
  "messageAlert": true,
  "marketAlert": false
}
```

#### Get All Users

```
GET /users
```

#### Get User by ID

```
GET /users/:id
```

#### Update User

```
PATCH /users/:id
Content-Type: application/json

{
  "email": "newemail@example.com"
  // ... other fields to update
}
```

#### Delete User

```
DELETE /users/:id
```

## 🔑 Key Production Patterns

### 1. Global Configuration Module

Configuration is centralized and loaded from environment variables:

```typescript
ConfigModule.forRoot({
  isGlobal: true,
  load: [appwriteConfig],
});
```

### 2. Appwrite Service

Global service for database operations:

```typescript
@Global()
@Module({
  providers: [AppwriteService],
  exports: [AppwriteService],
})
export class AppwriteModule {}
```

### 3. Business Logic in Services

All database operations and business logic are in services:

```typescript
async create(createUserDto: CreateUserDto): Promise<User> {
  const databaseId = this.appwriteService.getDatabaseId();
  const collectionId = this.appwriteService.getCollectionId('user');

  const user = await this.appwriteService.databases.createDocument(
    databaseId,
    collectionId,
    'unique()',
    { ...createUserDto },
  );

  return this.mapAppwriteDocToUser(user);
}
```

### 4. DTOs for Validation

Input validation using class-validator:

```typescript
export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  fullName: string;
  // ... other validated fields
}
```

### 5. Pipes for Validation

Global validation pipeline:

```typescript
app.useGlobalPipes(
  new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
  }),
);
```

### 6. Exception Filters

Consistent error handling:

```typescript
app.useGlobalFilters(new HttpExceptionFilter());
```

### 7. Interceptors

Request/response transformation and logging:

```typescript
app.useGlobalInterceptors(new TransformInterceptor(), new LoggingInterceptor());
```

## 🔐 Security Best Practices

1. **Environment Variables**: All sensitive data in `.env` files (never in code)
2. **Input Validation**: DTOs with class-validator prevent malicious data
3. **Error Handling**: Global filters hide sensitive information
4. **CORS**: Configured for frontend integration
5. **Compression**: Response compression for better performance
6. **Helmet**: Security headers for production
7. **Role-Based Access**: Guards for authorization

## 📊 Project Structure Benefits

- **Modularity**: Each feature is a self-contained module
- **Testability**: Services are easily testable and mockable
- **Scalability**: Easy to add new features without touching existing code
- **Maintainability**: Clear separation of concerns
- **Reusability**: Shared utilities in common module
- **Type Safety**: Full TypeScript support

## 🛠️ Technologies

- **Runtime**: Node.js
- **Framework**: NestJS (TypeScript)
- **Database**: Appwrite
- **Validation**: class-validator, class-transformer
- **Testing**: Jest, Supertest
- **Documentation**: Swagger/OpenAPI ready
- **DevOps**: npm scripts for build/run/test

## 📈 Performance Considerations

- Appwrite handles database connections and scaling
- Async/await for non-blocking operations
- Global pipes for early validation
- Interceptors for logging and monitoring
- Response compression enabled

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Environment Variables for Production

Ensure all `.env` variables are set on your production server:

```bash
NODE_ENV=production
PORT=3000
APPWRITE_* (all Appwrite configs)
JWT_SECRET=(strong random string)
```

### Running in Production

```bash
npm run start:prod
```

## 📚 Additional Resources

- [NestJS Documentation](https://docs.nestjs.com)
- [Appwrite Documentation](https://appwrite.io/docs)
- [class-validator](https://github.com/typestack/class-validator)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 📝 License

MIT

## 👨‍💻 Author

RubberTapAI Capstone Project
