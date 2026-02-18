import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument } from './schemas/order.schema';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrderStatus } from '../common/enums/order-status.enum';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
  ) {}

  create(userId: string, dto: CreateOrderDto) {
    return this.orderModel.create({ ...dto, userId });
  }

  findByUser(userId: string) {
    return this.orderModel.find({ userId }).sort({ createdAt: -1 });
  }

  findAll() {
    return this.orderModel.find().sort({ createdAt: -1 });
  }

  updateStatus(id: string, status: OrderStatus) {
    return this.orderModel.findByIdAndUpdate(id, { status }, { new: true });
  }
}
