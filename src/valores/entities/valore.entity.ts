
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Valuee extends Document {
  @Prop({ required: true, unique: true })
  codVal: string;

  @Prop({ required: true, unique: true })
  desVal: string;
}

export const ValueeSchema = SchemaFactory.createForClass(Valuee);

