import {
  IsEmail,
  IsString,
  IsBoolean,
  IsOptional,
  IsUrl,
  IsEnum,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ description: 'The email address of the user' }) // For Swagger docs
  @IsEmail()
  email!: string; // Added '!' - "Trust me, it will be assigned"

  @IsEnum(['farmer', 'admin', 'buyer'], {
    message: 'Role required',
  })
  role?: 'farmer' | 'admin' | 'buyer';

  @ApiPropertyOptional() // Tells Swagger this is not required
  @IsOptional() // Tells NestJS: "If this is missing, don't throw an error"
  @IsString()
  fullName?: string; // Using '?' is the professional way to mark optional fields

  @IsOptional()
  @IsString()
  fName?: string;

  @IsOptional()
  @IsString()
  lName?: string;

  // FIX: The decorator was @IsBoolean, but the type was string.
  // Professional engineers make these match exactly.
  @ApiProperty({ example: true })
  @IsOptional()
  @IsBoolean()
  subscription?: boolean;

  @IsOptional()
  @IsString()
  username?: string;

  @IsOptional()
  @IsUrl() // More specific than IsString for image URLs
  imageURL?: string;

  @IsOptional()
  @IsString()
  API_KEY?: string;

  @IsOptional()
  @IsBoolean()
  notif?: boolean;

  @IsOptional()
  @IsString()
  pushToken?: string;

  @IsOptional()
  @IsBoolean()
  weatherAlert?: boolean;

  @IsOptional()
  @IsBoolean()
  messageAlert?: boolean;

  @IsOptional()
  @IsBoolean()
  marketAlert?: boolean;
}
