
import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateValoreDto {

  @IsString()
  @IsOptional()
  _id?: string;


  @IsString()
  @IsNotEmpty()
  codVal: string;

  @IsString()
  @IsNotEmpty()
  desVal: string;
}
