import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument } from '../orders/schemas/order.schema';
import { User, UserDocument } from '../users/schemas/user.schema';
import { Product, ProductDocument } from '../products/schemas/product.schema';
import { Role } from '../common/enums/role.enum';
import { OrderStatus } from '../common/enums/order-status.enum';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  async getStats() {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const [
      revenueAgg,
      totalOrders,
      totalUsers,
      totalProducts,
      statusAgg,
      revenueByDay,
      topProducts,
      recentOrders,
    ] = await Promise.all([
      // totalRevenue
      this.orderModel.aggregate([
        { $group: { _id: null, total: { $sum: '$total' } } },
      ]),

      // totalOrders
      this.orderModel.countDocuments(),

      // totalUsers (role=USER)
      this.userModel.countDocuments({ role: Role.USER }),

      // totalProducts
      this.productModel.countDocuments(),

      // ordersByStatus
      this.orderModel.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),

      // revenueByDay (last 7 days)
      this.orderModel.aggregate([
        { $match: { createdAt: { $gte: sevenDaysAgo } } },
        {
          $group: {
            _id: {
              $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
            },
            revenue: { $sum: '$total' },
          },
        },
        { $sort: { _id: 1 } },
        { $project: { _id: 0, date: '$_id', revenue: 1 } },
      ]),

      // topProducts (top 5 by quantity)
      this.orderModel.aggregate([
        { $unwind: '$items' },
        {
          $group: {
            _id: '$items.productId',
            name: { $first: '$items.name' },
            totalQty: { $sum: '$items.quantity' },
          },
        },
        { $sort: { totalQty: -1 } },
        { $limit: 5 },
        { $project: { _id: 0, name: 1, totalQty: 1 } },
      ]),

      // recentOrders (last 5)
      this.orderModel
        .find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select('_id total status createdAt')
        .lean(),
    ]);

    const statusMap: Record<string, number> = {
      [OrderStatus.PENDING]: 0,
      [OrderStatus.PREPARING]: 0,
      [OrderStatus.ON_THE_WAY]: 0,
      [OrderStatus.DELIVERED]: 0,
    };
    for (const s of statusAgg) {
      statusMap[s._id] = s.count;
    }

    return {
      totalRevenue: revenueAgg[0]?.total ?? 0,
      totalOrders,
      totalUsers,
      totalProducts,
      ordersByStatus: statusMap,
      revenueByDay,
      topProducts,
      recentOrders: recentOrders.map((o: any) => ({
        id: String(o._id).slice(-6),
        total: o.total,
        status: o.status,
        createdAt: o.createdAt,
      })),
    };
  }
}
