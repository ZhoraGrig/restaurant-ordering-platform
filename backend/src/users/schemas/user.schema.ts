import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Role } from '../../common/enums/role.enum';

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop({ default: '' })
  address: string;

  @Prop({ default: '' })
  apartment: string;

  @Prop({ default: '' })
  floor: string;

  @Prop({ default: '' })
  intercom: string;

  @Prop({ default: '' })
  entrance: string;

  @Prop({ default: '' })
  phone: string;

  @Prop({ type: String, enum: Role, default: Role.USER })
  role: Role;
}

export type UserDocument = User & Document;
export const UserSchema = SchemaFactory.createForClass(User);
