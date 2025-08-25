import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';


@Schema({ timestamps: true })
export class OrderItem {
  @Prop()
  slug?: string;

  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  medPro: string;

  @Prop({ required: true })
  quantity: number;

  @Prop()
  image?: string;

  @Prop({ required: true })
  price: number;

  @Prop()
  size?: string;

  @Prop({ required: true })
  porIva: number;

  @Prop()
  venDat?: string;

  @Prop()
  observ?: string;

  @Prop()
  terminado?: boolean;

  @Prop({ type: Types.ObjectId, ref: 'Product', required: true })
  _id: Types.ObjectId;
}

@Schema({ timestamps: true })
export class Instrumento extends Document {
  @Prop({ required: true })
  codIns: string;

  @Prop({ required: true })
  name: string;

  @Prop({ type: [OrderItem], default: [] })
  orderItems: OrderItem[];
}

export const InstrumentoSchema = SchemaFactory.createForClass(Instrumento);
