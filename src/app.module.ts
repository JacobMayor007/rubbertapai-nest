import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './app/user/users.module';
import { AppwriteModule } from './config/appwrite.module';
import { appwriteConfig } from './config/appwrite';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appwriteConfig],
    }),
    AppwriteModule,
    UsersModule,
  ],
})
export class AppModule {}
