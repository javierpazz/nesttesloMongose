
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';


@Schema({ timestamps: true })
  export class Parte extends Document {
  @Prop({ unique: true, required: true })
  codPar: string;

  @Prop({ unique: true, required: true })
  name: string;

  @Prop()
  email: string;

  @Prop()
  domcomer: string;

  @Prop()
  cuit: string;

  @Prop()
  coniva: string;
}

export const ParteSchema = SchemaFactory.createForClass(Parte);

