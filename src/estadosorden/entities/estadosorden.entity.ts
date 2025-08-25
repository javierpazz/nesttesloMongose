//export class Estadosorden {}

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type StateOrdDocument = StateOrd & Document;

@Schema({ timestamps: true })
export class StateOrd extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  note: string;
}

export const StateOrdSchema = SchemaFactory.createForClass(StateOrd);

