import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsArray,
  IsBoolean,
  IsDateString,
  IsNumber,
  IsMongoId,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

class OrderItemDto {
  @IsMongoId() _id: string;

  @IsOptional() @IsString() slug?: string;
  @IsString() title: string;
  @IsString() medPro: string;
  @IsNumber() quantity: number;
  @IsOptional() @IsString() image?: string;
  @IsNumber() price: number;
  @IsOptional() @IsString() size?: string;
  @IsNumber() porIva: number;
  @IsOptional() @IsString() venDat?: string;
  @IsOptional() @IsString() observ?: string;
  @IsOptional() @IsBoolean() terminado?: boolean;
}

class ShippingAddressDto {
  @IsOptional() @IsString() firstName?: string;
  @IsOptional() @IsString() lastName?: string;
  @IsOptional() @IsString() address?: string;
  @IsOptional() @IsString() address2?: string;
  @IsOptional() @IsString() zip?: string;
  @IsOptional() @IsString() city?: string;
  @IsOptional() @IsString() country?: string;
  @IsOptional() @IsString() phone?: string;
}

export class CreateInvoiceDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  orderItems: OrderItemDto[];

  @ValidateNested()
  @Type(() => ShippingAddressDto)
  shippingAddress: ShippingAddressDto;

  @IsOptional() @IsString() paymentMethod?: string | number;

  @IsOptional() @IsNumber() subTotal?: number;
  @IsOptional() @IsNumber() shippingPrice?: number;
  @IsOptional() @IsNumber() tax?: number;
  @IsOptional() @IsNumber() total?: number;
  @IsOptional() @IsNumber() totalBuy?: number;

  // IDs de relaciones
  @IsOptional() @IsMongoId() codCus?: string; // Customer
  @IsOptional() @IsMongoId() codPar?: string; // Parte
  @IsOptional() @IsMongoId() codIns?: string; // Instrumento
  @IsOptional() @IsMongoId() codCon?: string; // Configuración
  @IsOptional() @IsMongoId() user?: string;   // User
  @IsOptional() @IsMongoId() id_client?: string; // Customer
  @IsOptional() @IsMongoId() id_parte?: string; // Parte
  @IsOptional() @IsMongoId() id_instru?: string; // Instrumento
  @IsOptional() @IsMongoId() id_config?: string; // Configuración

  // Documentos contables
  @IsOptional() @IsString() codConNum?: string;
  @IsOptional() @IsNumber() libNum?: number;
  @IsOptional() @IsNumber() folNum?: number;
  @IsOptional() @IsNumber() asiNum?: number;
  @IsOptional() @IsString() asiDat?: string;
  @IsOptional() @IsNumber() escNum?: number;
  @IsOptional() @IsNumber() asieNum?: number;
  @IsOptional() @IsString() asieDat?: string;

  @IsOptional() @IsBoolean() terminado?: boolean;

  // Facturación
  @IsOptional() @IsNumber() remNum?: number;
  @IsOptional() @IsString() remDat?: string;
  @IsOptional() @IsString() dueDat?: string;
  @IsOptional() @IsNumber() invNum?: number;
  @IsOptional() @IsString() invDat?: string;
  @IsOptional() @IsNumber() recNum?: number;
  @IsOptional() @IsString() recDat?: string;

  // Otros
  @IsOptional() @IsString() desVal?: string;
  @IsOptional() @IsString() notes?: string;
  @IsOptional() @IsString() salbuy?: string;
}
