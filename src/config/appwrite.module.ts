import { Module, Global } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Client, Account, Databases, Storage } from 'node-appwrite';

/**
 * APPWRITE SERVICE
 * Provides Appwrite SDK instances throughout your app
 */
export class AppwriteService {
  public readonly client: Client;
  public readonly account: Account;
  public readonly databases: Databases;
  public readonly storage: Storage;

  constructor(private configService: ConfigService) {
    // Initialize Appwrite client with your config
    // FIX: Used getOrThrow<string> to ensure we never pass undefined
    this.client = new Client()
      .setEndpoint(this.configService.getOrThrow<string>('appwrite.endpoint'))
      .setProject(this.configService.getOrThrow<string>('appwrite.projectId'))
      .setKey(this.configService.getOrThrow<string>('appwrite.apiKey'));

    // Initialize services
    this.account = new Account(this.client);
    this.databases = new Databases(this.client);
    this.storage = new Storage(this.client);
  }

  /**
   * Helper: Get collection ID by name
   */
  getCollectionId(collectionName: string): string {
    // FIX: specific string return type
    return this.configService.getOrThrow<string>(
      `appwrite.collections.${collectionName}`,
    );
  }

  /**
   * Helper: Get database ID
   */
  getDatabaseId(): string {
    // FIX: specific string return type
    return this.configService.getOrThrow<string>('appwrite.databaseId');
  }

  /**
   * Create client for specific user session
   */
  createClientForSession(session: string): Client {
    return new Client()
      .setEndpoint(this.configService.getOrThrow<string>('appwrite.endpoint'))
      .setProject(this.configService.getOrThrow<string>('appwrite.projectId'))
      .setSession(session);
  }

  /**
   * Create client for JWT
   */
  createClientForJWT(jwt: string): Client {
    return new Client()
      .setEndpoint(this.configService.getOrThrow<string>('appwrite.endpoint'))
      .setProject(this.configService.getOrThrow<string>('appwrite.projectId'))
      .setJWT(jwt);
  }
}

/**
 * GLOBAL MODULE
 * Makes AppwriteService available everywhere without importing
 */
@Global()
@Module({
  providers: [
    {
      provide: AppwriteService,
      useFactory: (configService: ConfigService) =>
        new AppwriteService(configService),
      inject: [ConfigService],
    },
  ],
  exports: [AppwriteService],
})
export class AppwriteModule {}
