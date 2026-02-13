import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // เปิดให้คนอื่นเรียกใช้ API เราได้ (CORS)
  app.enableCors();


  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true, // <--- บรรทัดนี้พระเอกของงาน ช่วยแปลง String เป็น Number
    transformOptions: {
      enableImplicitConversion: true, // ช่วยแปลงค่าให้อัตโนมัติ
    },
  }));

  await app.listen(3000);
}
bootstrap();