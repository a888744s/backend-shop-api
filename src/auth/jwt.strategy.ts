// src/auth/jwt.strategy.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(
        @InjectModel(User.name) private userModel: Model<User>,
        configService: ConfigService,
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // รับ Token จาก Header
            secretOrKey: configService.get<string>('JWT_SECRET') || 'MySuperSecretKey123',
        });
    }

    async validate(payload: { email: string }) {
        const { email } = payload;
        const user = await this.userModel.findOne({ email });

        if (!user) {
            throw new UnauthorizedException();
        }
        return user; // ถ้าผ่าน จะส่งข้อมูล user ไปให้ Controller ใช้งานต่อ
    }
}