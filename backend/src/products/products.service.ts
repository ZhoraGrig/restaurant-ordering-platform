import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from './schemas/product.schema';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  findAll(categoryId?: string) {
    const filter = categoryId ? { categoryId } : {};
    return this.productModel.find(filter).populate('categoryId').sort({ name: 1 });
  }

  findById(id: string) {
    return this.productModel.findById(id).populate('categoryId');
  }

  create(dto: CreateProductDto & { image?: string }) {
    return this.productModel.create(dto);
  }

  update(id: string, dto: CreateProductDto & { image?: string }) {
    return this.productModel.findByIdAndUpdate(id, dto, { new: true });
  }

  delete(id: string) {
    return this.productModel.findByIdAndDelete(id);
  }
}
