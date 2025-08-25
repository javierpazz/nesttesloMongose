import { IsString, IsNumber, IsDateString, IsOptional } from 'class-validator';

export class CreateConfigurationDto {


  @IsString()
  @IsOptional()
  _id?: string;

  @IsString()
  codCon: string;

  @IsString()
  coniva: string;

  @IsString()
  cuit: string;

  @IsString()
  domcomer: string;
  
  @IsString()
  feciniact: string;

  @IsString()
  ib: string;

  @IsString()
  name: string;

  @IsNumber()
  @IsOptional()
  numIntCaj?: number;

  @IsNumber()
  @IsOptional()
  numIntMov?: number;

  @IsNumber()
  @IsOptional()
  numIntOdp?: number;

  @IsNumber()
  @IsOptional()
  numIntRec?: number;

  @IsNumber()
  @IsOptional()
  numIntRem?: number;
}
