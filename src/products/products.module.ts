// ไฟล์: src/products/products.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose'; // 1. เพิ่มบรรทัดนี้
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { Product, ProductSchema } from './entities/product.entity'; // 2. เพิ่มบรรทัดนี้

@Module({
  imports: [
    // 3. ลงทะเบียน Schema เพื่อให้ Service เรียกใช้ได้
    MongooseModule.forFeature([{ name: Product.name, schema: ProductSchema }]),
  ],
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}