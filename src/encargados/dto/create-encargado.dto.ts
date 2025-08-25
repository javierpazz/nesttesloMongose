import { IsString, IsNotEmpty, IsOptional, IsEmail } from 'class-validator';

export class CreateEncargadoDto {

  @IsString()
  @IsOptional()
  _id?: string;

  @IsString()
  @IsNotEmpty()
  codEnc: string;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsOptional()
  @IsEmail()
  email?: string;
}
