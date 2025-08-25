
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';


@Schema({ timestamps: true })
export class Encargado extends Document{
  @Prop({ required: true, unique: true })
  codEnc: string;

  @Prop({ required: true, unique: true })
  name: string;

  @Prop()
  email?: string;
}

export const EncargadoSchema = SchemaFactory.createForClass(Encargado);
