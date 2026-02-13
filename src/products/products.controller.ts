import {
  Controller, Get, Post, Body, Patch, Param, Delete,
  Query, UseInterceptors, UploadedFile, BadRequestException
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
// เรียกใช้ของที่เราเตรียมไว้
import { FileInterceptor } from '@nestjs/platform-express';
import { multerConfigFactory } from '../common/utils/multer.config';
import { PRODUCT_IMAGE, PRODUCT_STORAGE_FOLDER } from './products.constants';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) { }

  @Post()
  @UseInterceptors(FileInterceptor('file', multerConfigFactory(
    PRODUCT_STORAGE_FOLDER,
    {
      maxSize: PRODUCT_IMAGE.MAX_SIZE,
      allowedMimeTypes: PRODUCT_IMAGE.ALLOWED_MIME_TYPES
    }
  )))
  create(
    @Body() createProductDto: CreateProductDto,
    @UploadedFile() file: Express.Multer.File // รับไฟล์เข้ามาในตัวแปร file
  ) {
    if (!file) {
      // ถ้าไม่ได้แนบไฟล์มา หรือไฟล์ผิดประเภท จะ error ตรงนี้
      throw new BadRequestException('Image file is required (Only .jpg, .png, .webp)');
    }

    // ส่งข้อมูลสินค้า + ชื่อไฟล์ที่เพิ่งอัปโหลด ไปให้ Service บันทึก
    return this.productsService.create(createProductDto, file.filename);
  }

  @Get()
  findAll(@Query() query: any) {
    return this.productsService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productsService.update(id, updateProductDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productsService.remove(id);
  }
}