import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Supplier extends Document {

  @Prop({ required: true, unique: true })
  codSup: string;

  @Prop({ required: true, unique: true })
  name: string;

  @Prop()
  email?: string;

  @Prop()
  domcomer?: string;

  @Prop()
  cuit?: string;

  @Prop()
  coniva?: string;
}

export const SupplierSchema = SchemaFactory.createForClass(Supplier);
