import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Category, CategoryDocument } from './schemas/category.schema';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectModel(Category.name) private categoryModel: Model<CategoryDocument>,
  ) {}

  findAll() {
    return this.categoryModel.find().sort({ name: 1 });
  }

  findById(id: string) {
    return this.categoryModel.findById(id);
  }

  create(dto: CreateCategoryDto) {
    return this.categoryModel.create(dto);
  }

  update(id: string, dto: CreateCategoryDto) {
    return this.categoryModel.findByIdAndUpdate(id, dto, { new: true });
  }

  delete(id: string) {
    return this.categoryModel.findByIdAndDelete(id);
  }
}
