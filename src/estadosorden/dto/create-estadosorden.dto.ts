// export class CreateEstadosordenDto {}

import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateStateOrdDto {


  @IsString()
  @IsOptional()
  _id?: string;
    
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  note: string;
}
