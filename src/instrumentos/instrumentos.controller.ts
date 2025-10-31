import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Put } from '@nestjs/common';
import { InstrumentosService } from './instrumentos.service';
import { CreateInstrumentoDto } from './dto/create-instrumento.dto';
import { UpdateInstrumentoDto } from './dto/update-instrumento.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { CreateParamsDto } from './dto/create-params.dto';

@Controller('instrumentos')
export class InstrumentosController {
  constructor(private readonly instrumentosService: InstrumentosService) {}

@Put('admin/det')
  updateDet(@Body() createParamsDto: any) {
    return this.instrumentosService.updateDet(createParamsDto);
  }


  @Post('admin')
  create(@Body() createInstrumentoDto: any) {
    return this.instrumentosService.create(createInstrumentoDto);
  }

  @Get('admin')
  findAllAdm( @Query() paginationDto: PaginationDto ) {
    return this.instrumentosService.findAllAdm( paginationDto );
  }


  @Get('admin/:id')
  findOne(@Param('id') id: string) {
    return this.instrumentosService.findOne(id);
  }

  @Patch('admin')
  update(@Body() updateInstrumentoDto: UpdateInstrumentoDto) {
    return this.instrumentosService.update(updateInstrumentoDto);
  }

  @Delete('admin/:id')
  remove(@Param('id') id: string) {
    return this.instrumentosService.remove(id);
  }
}
