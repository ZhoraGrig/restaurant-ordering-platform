import {
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server } from 'socket.io';
import { OrderDocument } from './schemas/order.schema';

@WebSocketGateway({
  cors: { origin: 'http://localhost:5173', credentials: true },
})
export class OrdersGateway {
  @WebSocketServer()
  server: Server;

  notifyNewOrder(order: OrderDocument) {
    this.server.emit('newOrder', order);
  }
}
