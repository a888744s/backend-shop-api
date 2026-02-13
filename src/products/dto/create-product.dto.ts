// ไฟล์: src/products/dto/create-product.dto.ts
// 1. เพิ่ม IsArray เข้ามาในรายการ import
import { IsString, IsNotEmpty, IsNumber, Min, IsOptional, IsArray } from 'class-validator';

export class CreateProductDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsNumber()
    @Min(0)
    price: number;

    @IsString()
    @IsOptional()
    description?: string;

    // --- ส่วนที่เพิ่มใหม่สำหรับเก็บสี ---
    @IsOptional()            // สีจะไม่ใส่มาก็ได้ (เผื่อสินค้าบางตัวไม่มีให้เลือกสี)
    @IsArray()               // ต้องส่งมาเป็น Array [...] เท่านั้น
    @IsString({ each: true }) // สมาชิกข้างในต้องเป็น String ทุกตัว (เช่น ["red", "blue"])
    colors?: string[];
}