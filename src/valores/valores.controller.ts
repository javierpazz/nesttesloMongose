import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ValoresService } from './valores.service';
import { CreateValoreDto } from './dto/create-valore.dto';
import { UpdateValoreDto } from './dto/update-valore.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';

@Controller('valores')
export class ValoresController {
  constructor(private readonly valoresService: ValoresService) {}

  @Post('admin')
  create(@Body() createValoreDto: CreateValoreDto) {
    return this.valoresService.create(createValoreDto);
  }

  @Get('admin')
  findAllAdm( @Query() paginationDto: PaginationDto ) {
    return this.valoresService.findAllAdm( paginationDto );
  }


  @Get('admin/:id')
  findOne(@Param('id') id: string) {
    return this.valoresService.findOne(id);
  }

  @Patch('admin')
  update(@Body() updateValoreDto: UpdateValoreDto) {
    return this.valoresService.update(updateValoreDto);
  }

  @Delete('admin/:id')
  remove(@Param('id') id: string) {
    return this.valoresService.remove(id);
  }
}
