import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';


@Schema({ timestamps: true, versionKey: false })
export class Configuration extends Document {
  @Prop({ unique: true, required: true, trim: true })
  codCon: string;

  @Prop({ unique: true, required: true, trim: true })
  name: string;

  @Prop({ trim: true })
  domcomer: string;

  @Prop({ trim: true })
  cuit: string;

  @Prop({ trim: true })
  coniva: string;

  @Prop({ trim: true })
  ib: string;

  @Prop({ trim: true })
  feciniact: string;  // mejor que string, Nest + Mongoose lo manejan bien como fecha

  @Prop({ default: 0 })
  numIntRem: number;

  @Prop({ default: 0 })
  numIntRec: number;

  @Prop({ default: 0 })
  numIntOdp: number;

  @Prop({ default: 0 })
  numIntCaj: number;

  @Prop({ default: 0 })
  numIntMov: number;

  @Prop({ default: 0 })
  numIntCli: number;
}

export const ConfigurationSchema = SchemaFactory.createForClass(Configuration);
