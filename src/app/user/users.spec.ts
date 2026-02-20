import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { CreateUserDto } from './dto/create-user.dto';
import { AppwriteService } from '../../config/appwrite.module';

describe('UsersService', () => {
  let service: UsersService;
  let appwriteService: AppwriteService;

  const mockAppwriteService = {
    getDatabaseId: jest.fn().mockReturnValue('db_123'),
    getCollectionId: jest.fn().mockReturnValue('col_123'),
    databases: {
      createDocument: jest.fn(),
      listDocuments: jest.fn(),
      getDocument: jest.fn(),
      updateDocument: jest.fn(),
      deleteDocument: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: AppwriteService,
          useValue: mockAppwriteService,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    appwriteService = module.get<AppwriteService>(AppwriteService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new user', async () => {
      const createUserDto: CreateUserDto = {
        email: 'test@example.com',
        fullName: 'Test User',
        fName: 'Test',
        lName: 'User',
        subscription: true,
        username: 'testuser',
        imageURL: 'https://example.com/image.jpg',
        API_KEY: 'api_key_123',
        notif: true,
        role: 'farmer',
        pushToken: 'push_token_123',
        weatherAlert: true,
        messageAlert: true,
        marketAlert: false,
      };

      const mockDocument = {
        $id: 'user_123',
        $createdAt: new Date().toISOString(),
        ...createUserDto,
      };

      mockAppwriteService.databases.createDocument.mockResolvedValue(
        mockDocument,
      );

      const result = await service.create(createUserDto);
      expect(result).toBeDefined();
      expect(result.$id).toBe('user_123');
      expect(result.email).toBe(createUserDto.email);
    });
  });

  describe('findOne', () => {
    it('should return a user by id', async () => {
      const mockDocument = {
        $id: 'user_123',
        $createdAt: new Date().toISOString(),
        email: 'test@example.com',
        fullName: 'Test User',
        fName: 'Test',
        lName: 'User',
        subscription: true,
        username: 'testuser',
        imageURL: 'https://example.com/image.jpg',
        API_KEY: 'api_key_123',
        notif: true,
        pushToken: 'push_token_123',
        weatherAlert: true,
        messageAlert: true,
        marketAlert: false,
      };

      mockAppwriteService.databases.getDocument.mockResolvedValue(mockDocument);

      const currentUser = {
        $id: 'user_123',
        $createdAt: new Date().toISOString(),
        email: 'test@example.com',
        fullName: 'Test User',
        fName: 'Test',
        lName: 'User',
        subscription: true,
        username: 'testuser',
        imageURL: 'https://example.com/image.jpg',
        API_KEY: 'api_key_123',
        notif: true,
        pushToken: 'push_token_123',
        weatherAlert: true,
        messageAlert: true,
        marketAlert: false,
      };

      const result = await service.findOne('user_123', currentUser);
      expect(result).toBeDefined();
      expect(result?.email).toBe('test@example.com');
    });
  });

  describe('update', () => {
    it('should update a user', async () => {
      const mockDocument = {
        $id: 'user_123',
        $createdAt: new Date().toISOString(),
        email: 'updated@example.com',
        fullName: 'Test User',
        fName: 'Test',
        lName: 'User',
        subscription: true,
        username: 'testuser',
        imageURL: 'https://example.com/image.jpg',
        API_KEY: 'api_key_123',
        notif: true,
        pushToken: 'push_token_123',
        weatherAlert: true,
        messageAlert: true,
        marketAlert: false,
      };

      mockAppwriteService.databases.updateDocument.mockResolvedValue(
        mockDocument,
      );

      const result = await service.update('user_123', {
        email: 'updated@example.com',
      });
      expect(result?.email).toBe('updated@example.com');
    });
  });

  describe('remove', () => {
    it('should remove a user', async () => {
      mockAppwriteService.databases.deleteDocument.mockResolvedValue(true);

      const result = await service.remove('user_123');
      expect(result).toBe(true);
    });
  });
});

describe('UsersController', () => {
  let controller: UsersController;
  let service: UsersService;

  const mockAppwriteService = {
    getDatabaseId: jest.fn().mockReturnValue('db_123'),
    getCollectionId: jest.fn().mockReturnValue('col_123'),
    databases: {
      createDocument: jest.fn(),
      listDocuments: jest.fn(),
      getDocument: jest.fn(),
      updateDocument: jest.fn(),
      deleteDocument: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        UsersService,
        {
          provide: AppwriteService,
          useValue: mockAppwriteService,
        },
      ],
    }).compile();

    controller = module.get<UsersController>(UsersController);
    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a user', async () => {
    const createUserDto: CreateUserDto = {
      email: 'test@example.com',
      fullName: 'Test User',
      fName: 'Test',
      lName: 'User',
      subscription: true,
      username: 'testuser',
      imageURL: 'https://example.com/image.jpg',
      API_KEY: 'api_key_123',
      role: 'farmer',
      notif: true,
      pushToken: 'push_token_123',
      weatherAlert: true,
      messageAlert: true,
      marketAlert: false,
    };

    const mockUser: any = {
      $id: 'user_123',
      email: 'test@example.com',
    };

    const mockDocument = {
      $id: 'user_123',
      $createdAt: new Date().toISOString(),
      ...createUserDto,
    };

    mockAppwriteService.databases.createDocument.mockResolvedValue(
      mockDocument,
    );

    const result = await controller.create(createUserDto);
    expect(result).toBeDefined();
    expect(result.email).toBe(createUserDto.email);
  });
});
