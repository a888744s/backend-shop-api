import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';
// import ตัวช่วยลบไฟล์ที่เราสร้างไว้ตอนแรก
import { safeUnlinkByRelativePath } from '../common/utils/file.utils';
import { PRODUCT_STORAGE_FOLDER } from './products.constants';
import * as path from 'path';

@Injectable()
export class ProductsService {
  constructor(@InjectModel(Product.name) private productModel: Model<Product>) { }

  // 1. รับ imageFileName เข้ามาเพิ่ม
  async create(createProductDto: CreateProductDto, imageFileName: string): Promise<Product> {
    const newProduct = new this.productModel({
      ...createProductDto,
      image: imageFileName, // บันทึกชื่อรูปลง Database
    });
    return newProduct.save();
  }

  async findAll(query: any): Promise<Product[]> {
    const { keyword, minPrice, maxPrice, sort } = query;
    let filter: any = {};

    if (keyword) {
      filter.name = { $regex: keyword, $options: 'i' };
    }

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    return this.productModel.find(filter)
      .sort({ price: sort === 'desc' ? -1 : 1 })
      .exec();
  }

  async findOne(id: string): Promise<Product> {
    const product = await this.productModel.findById(id).exec();
    if (!product) {
      throw new NotFoundException(`Product #${id} not found`);
    }
    return product;
  }

  async update(id: string, updateProductDto: UpdateProductDto): Promise<Product> {
    const existingProduct = await this.productModel
      .findByIdAndUpdate(id, updateProductDto, { new: true })
      .exec();

    if (!existingProduct) {
      throw new NotFoundException(`Product #${id} not found`);
    }
    return existingProduct;
  }

  async remove(id: string): Promise<Product> {
    const deletedProduct = await this.productModel.findByIdAndDelete(id).exec();
    if (!deletedProduct) {
      throw new NotFoundException(`Product #${id} not found`);
    }

    // (ของแถม) ลบไฟล์รูปภาพออกจากเครื่องเมื่อลบสินค้า
    if (deletedProduct.image && deletedProduct.image !== 'nopic.png') {
      const imagePath = path.join('uploads', PRODUCT_STORAGE_FOLDER, deletedProduct.image);
      await safeUnlinkByRelativePath(imagePath);
    }

    return deletedProduct;
  }
}