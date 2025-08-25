import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { EncargadosService } from './encargados.service';
import { CreateEncargadoDto } from './dto/create-encargado.dto';
import { UpdateEncargadoDto } from './dto/update-encargado.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';

@Controller('encargados')
export class EncargadosController {
  constructor(private readonly encargadosService: EncargadosService) {}

  @Post('admin')
  create(@Body() createEncargadoDto: CreateEncargadoDto) {
    return this.encargadosService.create(createEncargadoDto);
  }

  @Get('admin')
  findAllAdm( @Query() paginationDto: PaginationDto ) {
    return this.encargadosService.findAllAdm( paginationDto );
  }


  @Get('admin/:id')
  findOne(@Param('id') id: string) {
    return this.encargadosService.findOne(id);
  }

  @Patch('admin')
  update(@Body() updateEncargadoDto: UpdateEncargadoDto) {
    return this.encargadosService.update(updateEncargadoDto);
  }

  @Delete('admin/:id')
  remove(@Param('id') id: string) {
    return this.encargadosService.remove(id);
  }
}
