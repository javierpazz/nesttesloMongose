
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

class OrderItem {
  @Prop() slug: string;
  @Prop({ required: true }) title: string;
  @Prop({ required: true }) medPro: string;
  @Prop({ required: true }) quantity: number;
  @Prop() image: string;
  @Prop({ required: true }) price: number;
  @Prop() size: string;
  @Prop({ required: true }) porIva: number;
  @Prop() venDat: string;
  @Prop() observ: string;
  @Prop() terminado: boolean;
  @Prop({ type: Types.ObjectId, ref: 'Product', required: true }) _id: Types.ObjectId;
}

class Location {
  @Prop() lat: number;
  @Prop() lng: number;
  @Prop() address: string;
  @Prop() name: string;
  @Prop() vicinity: string;
  @Prop() googleAddressId: string;
}

class ShippingAddress {
  @Prop() fullName: string;
  @Prop() firstName: string;
  @Prop() lastName: string;
  @Prop() address: string;
  @Prop() address2: string;
  @Prop() city: string;
  @Prop() postalCode: string;
  @Prop() zip: string;
  @Prop() country: string;
  @Prop() cuit: string;
  @Prop() phone: string;
  @Prop({ type: Location }) location: Location;
}

class PaymentResult {
  @Prop() id: string;
  @Prop() status: string;
  @Prop() update_time: string;
  @Prop() email_address: string;
}

@Schema({ timestamps: true })
export class Order extends Document {
  @Prop({ type: [OrderItem] }) orderItems: OrderItem[];

  @Prop({ type: ShippingAddress }) shippingAddress: ShippingAddress;

  @Prop() paymentMethod: string;
  @Prop({ type: PaymentResult }) paymentResult: PaymentResult;

  @Prop() numberOfItems: number;
  @Prop() subTotal: number;
  @Prop() shippingPrice: number;
  @Prop() tax: number;
  @Prop() total: number;
  @Prop() totalBuy: number;

  @Prop({ type: Types.ObjectId, ref: 'Customer' }) id_client: Types.ObjectId;
  @Prop({ type: Types.ObjectId, ref: 'Parte' }) id_parte: Types.ObjectId;
  @Prop({ type: Types.ObjectId, ref: 'Instrumento' }) id_instru: Types.ObjectId;

  @Prop() libNum: number;
  @Prop() folNum: number;
  @Prop() asiNum: number;
  @Prop() asiDat: Date;
  @Prop() escNum: number;
  @Prop() asieNum: number;
  @Prop() asieDat: Date;

  @Prop({ default: false }) terminado: boolean;

  @Prop({ type: Types.ObjectId, ref: 'Configuration' }) id_config: Types.ObjectId;
  @Prop({ type: Types.ObjectId, ref: 'Configuration' }) id_config2: Types.ObjectId;
  @Prop() codConNum: string;
  @Prop({ type: Types.ObjectId, ref: 'Comprobante' }) codCom: Types.ObjectId;

  @Prop() isHaber: boolean;
  @Prop({ type: Types.ObjectId, ref: 'User' }) user: Types.ObjectId;
  @Prop({ type: Types.ObjectId, ref: 'Delivery' }) id_delivery: Types.ObjectId;
  @Prop({ type: Types.ObjectId, ref: 'Address' }) id_address: Types.ObjectId;
  @Prop({ type: Types.ObjectId, ref: 'Supplier' }) supplier: Types.ObjectId;

  @Prop({ default: false }) isPaid: boolean;
  @Prop() paidAt: Date;
  @Prop({ default: false }) isDelivered: boolean;
  @Prop() deliveredAt: Date;

  @Prop() remNum: number;
  @Prop() remDat: Date;
  @Prop() dueDat: Date;
  @Prop() movpvNum: number;
  @Prop() movpvDat: Date;
  @Prop() invNum: number;
  @Prop() invDat: Date;
  @Prop() recNum: number;
  @Prop() recDat: Date;

  @Prop() desVal: string;
  @Prop() ordNum: number;
  @Prop() notes: string;
  @Prop() salbuy: string;
  @Prop() pedcotNum: number;
  @Prop() pedcotDat: Date;
  @Prop() cotNum: number;
  @Prop() cotDat: Date;
  @Prop() ordYes: string;
  @Prop() staOrd: string;
  @Prop() status: string;

  @Prop() lat: number;
  @Prop() lng: number;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
OrderSchema.index({ notes: 'text', orderItems: 'text' });

