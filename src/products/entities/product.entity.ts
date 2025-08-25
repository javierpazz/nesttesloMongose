
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ProductDocument = Product & Document;

@Schema({ timestamps: true, versionKey: false })
export class Review {
  @Prop()
  name: string;

  @Prop()
  comment: string;

  @Prop()
  rating: number;
}

const ReviewSchema = SchemaFactory.createForClass(Review);

@Schema({ timestamps: true, versionKey: false })
export class Product extends Document {
  @Prop({ required: true })
  codPro: string;

  @Prop({ required: true })
  codigoPro: string;

  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  medPro: string;

  @Prop()
  slug: string;

  @Prop()
  image: string;

  @Prop([String])
  images: string[];

  @Prop()
  image1: string;

  @Prop()
  image2: string;

  @Prop()
  image3: string;

  @Prop()
  brand: string;

  @Prop()
  category: string;

  @Prop({ type: Types.ObjectId, ref: 'Configuration' })
  id_config: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Supplier' })
  supplier: Types.ObjectId;

  @Prop()
  id_category: string;

  @Prop()
  description: string;

  @Prop()
  price: number;

  @Prop()
  priceBuy: number;

  @Prop()
  inStock: number;

  @Prop()
  minStock: number;

  @Prop()
  porIva: number;

  @Prop()
  rating: number;

  @Prop()
  numReviews: number;

  @Prop({ type: [ReviewSchema] })
  reviews: Review[];

  @Prop([String])
  tags: string[];

  @Prop({
    enum: ['shirts', 'pants', 'hoodies', 'hats'],
  })
  type: string;

  @Prop({
    enum: ['men', 'women', 'kid', 'unisex'],
  })
  gender: string;

  @Prop({
    type: [String],
    enum: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'],
  })
  sizes: string[];
}

export const ProductSchema = SchemaFactory.createForClass(Product);

ProductSchema.index({ codigoPro: 1, id_config: 1 }, { unique: true });

