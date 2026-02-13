// src/auth/schemas/user.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class User extends Document {
    @Prop({ required: true, unique: true }) // email ห้ามซ้ำ
    email: string;

    @Prop({ required: true })
    password: string; // เก็บแบบ Hash (รหัสลับ) ห้ามเก็บตรงๆ
}

export const UserSchema = SchemaFactory.createForClass(User);