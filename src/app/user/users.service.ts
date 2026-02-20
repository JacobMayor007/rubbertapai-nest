import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { AppwriteService } from '../../config/appwrite.module';
import { Models } from 'node-appwrite';

@Injectable()
export class UsersService {
  private readonly collectionId = 'user';

  constructor(private appwriteService: AppwriteService) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const databaseId = this.appwriteService.getDatabaseId();
    const collectionId = this.appwriteService.getCollectionId(
      this.collectionId,
    );

    const user = await this.appwriteService.databases.createDocument<
      Models.Document & User
    >(databaseId, collectionId, 'unique()', {
      ...createUserDto,
    });

    return this.mapAppwriteDocToUser(user);
  }

  async findOne(id: string, currentUser: User): Promise<User | null> {
    const databaseId = this.appwriteService.getDatabaseId();
    const collectionId = this.appwriteService.getCollectionId(
      this.collectionId,
    );

    try {
      const user = await this.appwriteService.databases.getDocument<
        Models.Document & User
      >(databaseId, collectionId, id);
      return this.returnFullOrHalfInfo(id, currentUser, user);
    } catch (error) {
      return null;
    }
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User | null> {
    const databaseId = this.appwriteService.getDatabaseId();
    const collectionId = this.appwriteService.getCollectionId(
      this.collectionId,
    );

    try {
      const user = await this.appwriteService.databases.updateDocument<
        Models.Document & User
      >(databaseId, collectionId, id, updateUserDto);
      return this.mapAppwriteDocToUser(user);
    } catch (error) {
      return null;
    }
  }

  async remove(id: string): Promise<boolean> {
    const databaseId = this.appwriteService.getDatabaseId();
    const collectionId = this.appwriteService.getCollectionId(
      this.collectionId,
    );

    try {
      await this.appwriteService.databases.deleteDocument(
        databaseId,
        collectionId,
        id,
      );
      return true;
    } catch (error) {
      return false;
    }
  }

  private mapAppwriteDocToUser(doc: Models.Document & User): User {
    return {
      $id: doc.$id,
      $createdAt: doc.$createdAt,
      email: doc.email,
      fullName: doc.fullName,
      fName: doc.fName,
      lName: doc.lName,
      subscription: doc.subscription,
      username: doc.username,
      imageURL: doc.imageURL,
      role: doc.role,
      API_KEY: doc.API_KEY,
      notif: doc.notif,
      pushToken: doc.pushToken,
      weatherAlert: doc.weatherAlert,
      messageAlert: doc.messageAlert,
      marketAlert: doc.marketAlert,
    };
  }

  private returnFullOrHalfInfo(
    id: string,
    currentUser: User,
    doc: Models.Document & User,
  ): User {
    const fullUser = this.mapAppwriteDocToUser(doc);

    if (id === currentUser.$id || currentUser.role === 'admin') {
      return fullUser;
    }

    return {
      $id: fullUser.$id,
      $createdAt: fullUser.$createdAt,
      fullName: fullUser.fullName,
      username: fullUser.username,
      imageURL: fullUser.imageURL,
      role: fullUser.role,
      email: fullUser.email, // 🔒 Consider if guests should see this
    } as User;
  }
}
