import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';


@Schema({ timestamps: true })
  export class User extends Document {
    @Prop({ required: true })
  name: string;

  // @Prop()
  // lastname?: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop()
  phone?: string;

  @Prop({ required: true })
  password: string;

  @Prop()
  resetToken?: string;

  @Prop()
  image?: string;

  @Prop({ type: Boolean, default: false, required: true })
  isAdmin: boolean;

  @Prop({ type: Boolean, default: true, required: true })
  isActive: boolean;

  @Prop({
    type: String,
    enum: ['admin', 'user', 'super-user', 'SEO', 'client'],
    default: 'client',
    required: true,
  })
  role: string;

  @Prop([
    {
      id: { type: Number, required: true },
      name: { type: String, required: true },
      image: { type: String },
      route: { type: String, required: true },
    },
  ])
  roles: {
    id: number;
    name: string;
    image?: string;
    route: string;
  }[];
}

export const UserSchema = SchemaFactory.createForClass(User);
