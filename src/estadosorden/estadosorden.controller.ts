import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { EstadosordenService } from './estadosorden.service';
import { CreateStateOrdDto } from './dto/create-estadosorden.dto';
import { UpdateEstadosordenDto } from './dto/update-estadosorden.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';

@Controller('estadosorden')
export class EstadosordenController {
  constructor(private readonly estadosordensService: EstadosordenService) {}

  @Post('admin')
  create(@Body() createEstadosordenDto: CreateStateOrdDto) {
    return this.estadosordensService.create(createEstadosordenDto);
  }

  @Get('admin')
  findAllAdm( @Query() paginationDto: PaginationDto ) {
    return this.estadosordensService.findAllAdm( paginationDto );
  }


  @Get('admin/:id')
  findOne(@Param('id') id: string) {
    return this.estadosordensService.findOne(id);
  }

  @Patch('admin')
  update(@Body() updateEstadosordenDto: UpdateEstadosordenDto) {
    return this.estadosordensService.update(updateEstadosordenDto);
  }

  @Delete('admin/:id')
  remove(@Param('id') id: string) {
    return this.estadosordensService.remove(id);
  }
}
