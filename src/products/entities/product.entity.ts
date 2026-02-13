import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Product extends Document {
  @Prop({ required: true })
  name: string;

  @Prop()
  price: number;

  @Prop()
  description: string;

  @Prop([String])
  colors: string[];

  // --- เพิ่มบรรทัดนี้ครับ ---
  @Prop({ default: 'nopic.png' }) // ถ้าไม่อัปโหลดรูป จะให้เป็น nopic.png
  image: string;
  // -----------------------
}

export const ProductSchema = SchemaFactory.createForClass(Product);