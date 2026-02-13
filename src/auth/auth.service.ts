// src/auth/auth.service.ts
import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { AuthCredentialsDto } from './dto/auth-credentials.dto';

@Injectable()
export class AuthService {
    constructor(
        @InjectModel(User.name) private userModel: Model<User>,
        private jwtService: JwtService,
    ) { }

    // 1. สมัครสมาชิก (Signup)
    async signUp(authCredentialsDto: AuthCredentialsDto): Promise<void> {
        const { email, password } = authCredentialsDto;

        // Hash รหัสผ่านก่อนเก็บลง DB
        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = new this.userModel({ email, password: hashedPassword });

        try {
            await user.save();
        } catch (error) {
            // รหัส 11000 คือ error ของ MongoDB เวลาข้อมูลซ้ำ (Duplicate Key)
            if (error.code === 11000) {
                throw new ConflictException('Email นี้ถูกใช้งานไปแล้ว');
            }
            throw error;
        }
    }

    // 2. เข้าสู่ระบบ (Signin)
    async signIn(authCredentialsDto: AuthCredentialsDto): Promise<{ accessToken: string }> {
        const { email, password } = authCredentialsDto;
        const user = await this.userModel.findOne({ email });

        // เช็คว่ามี user ไหม และรหัสผ่านตรงกันไหม
        if (user && (await bcrypt.compare(password, user.password))) {
            const payload = { email };
            const accessToken = await this.jwtService.sign(payload);
            return { accessToken };
        } else {
            throw new UnauthorizedException('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
        }
    }
}