import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { ProductsModule } from './products/products.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    // 1. โหลดค่าจาก .env
    ConfigModule.forRoot({ isGlobal: true }),

    // 2. เชื่อมต่อ MongoDB
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('MONGO_URI'),
      }),
      inject: [ConfigService],
    }),

    // 3. เปิดให้เข้าถึงไฟล์รูปภาพผ่าน URL (/uploads)
    ServeStaticModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const uploadDest = config.get<string>('UPLOAD_DEST') || 'uploads';
        // ทำให้ Path ถูกต้อง ไม่ว่าจะเป็น Windows หรือ Mac
        const normalized = uploadDest.replace(/^(\.\.(\/|\\|$))+/, '');
        return [
          {
            rootPath: join(process.cwd(), normalized),
            serveRoot: '/uploads', // เรียกผ่าน http://localhost:3000/uploads/...
          },
        ];
      },
    }),

    ProductsModule,

    AuthModule,
  ],
})
export class AppModule { }