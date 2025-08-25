import { IsString, IsOptional, IsNotEmpty, IsEmail } from 'class-validator';
export class CreateProveedoreDto {

  @IsString()
  @IsOptional()
  _id?: string;


  @IsString()
  @IsNotEmpty()
  codSup: string;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  domcomer?: string;

  @IsOptional()
  @IsString()
  cuit?: string;

  @IsOptional()
  @IsString()
  coniva?: string;
}
