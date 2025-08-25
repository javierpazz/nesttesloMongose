import { PartialType } from '@nestjs/mapped-types';
import { CreateStateOrdDto } from './create-estadosorden.dto';

export class UpdateEstadosordenDto extends PartialType(CreateStateOrdDto) {}
