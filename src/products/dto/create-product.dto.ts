
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsNumber,
  IsArray,
  IsMongoId,
  ValidateNested,
  IsEnum,
  Min,
  Max,
} from 'class-validator';
import { Type } from 'class-transformer';

class ReviewDto {

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  comment?: string;

  @IsNumber()
  @Min(0)
  @Max(5)
  rating: number;
}

export class CreateProductDto {

  @IsString()
  @IsOptional()
  _id?: string;


  @IsString()
  @IsNotEmpty()
  codPro: string;

  @IsString()
  @IsNotEmpty()
  codigoPro: string;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  medPro?: string;

  @IsOptional()
  @IsString()
  slug?: string;

  @IsOptional()
  @IsString()
  image?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  images?: string[];

  @IsOptional()
  @IsString()
  image1?: string;

  @IsOptional()
  @IsString()
  image2?: string;

  @IsOptional()
  @IsString()
  image3?: string;

  @IsOptional()
  @IsString()
  brand?: string;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsMongoId()
  id_config?: string;

  @IsOptional()
  @IsMongoId()
  supplier?: string;

  @IsOptional()
  @IsString()
  id_category?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  description?: string;

  @IsOptional()
  @IsNumber()
  price?: number;

  @IsOptional()
  @IsNumber()
  priceBuy?: number;

  @IsOptional()
  @IsNumber()
  inStock?: number;

  @IsOptional()
  @IsNumber()
  minStock?: number;

  @IsOptional()
  @IsNumber()
  porIva?: number;

  @IsOptional()
  @IsNumber()
  rating?: number;

  @IsOptional()
  @IsNumber()
  numReviews?: number;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => ReviewDto)
  reviews?: ReviewDto[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @IsOptional()
  @IsEnum(['shirts', 'pants', 'hoodies', 'hats'])
  type?: string;

  @IsOptional()
  @IsEnum(['men', 'women', 'kid', 'unisex'])
  gender?: string;

  @IsOptional()
  @IsArray()
  @IsEnum(['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'], { each: true })
  sizes?: string[];
}

