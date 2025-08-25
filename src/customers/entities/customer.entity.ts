import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';


@Schema({ timestamps: true })
export class Customer extends Document {

  @Prop({ required: true, unique: true })
  codCus: string;

  @Prop({ required: true, unique: true })
  nameCus: string;

  @Prop()
  emailCus?: string;

  @Prop()
  domcomer?: string;

  @Prop()
  cuit?: string;

  @Prop()
  coniva?: string;
}

export const CustomerSchema = SchemaFactory.createForClass(Customer);
