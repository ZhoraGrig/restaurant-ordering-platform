import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async findByEmail(email: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ email });
  }

  async findById(id: string): Promise<UserDocument | null> {
    return this.userModel.findById(id);
  }

  async create(data: Partial<User>): Promise<UserDocument> {
    return this.userModel.create(data);
  }

  async updateAddress(
    id: string,
    dto: { address: string; apartment?: string; floor?: string; intercom?: string; entrance?: string; phone?: string },
  ): Promise<UserDocument | null> {
    return this.userModel.findByIdAndUpdate(
      id,
      {
        address: dto.address,
        apartment: dto.apartment ?? '',
        floor: dto.floor ?? '',
        intercom: dto.intercom ?? '',
        entrance: dto.entrance ?? '',
        phone: dto.phone ?? '',
      },
      { new: true },
    );
  }
}
