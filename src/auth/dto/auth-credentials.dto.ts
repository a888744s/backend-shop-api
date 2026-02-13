// src/auth/dto/auth-credentials.dto.ts
import { IsString, MinLength, IsEmail } from 'class-validator';

export class AuthCredentialsDto {
    @IsEmail()
    email: string;

    @IsString()
    @MinLength(8, { message: 'Password ต้องยาวเกิน 8 ตัวอักษร' })
    password: string;
}