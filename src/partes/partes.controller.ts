import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { PartesService } from './partes.service';
import { CreateParteDto } from './dto/create-parte.dto';
import { UpdateParteDto } from './dto/update-parte.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';

@Controller('partes')
export class PartesController {
  constructor(private readonly partesService: PartesService) {}

  @Post('admin')
  create(@Body() createParteDto: CreateParteDto) {
    return this.partesService.create(createParteDto);
  }

  @Get('admin')
  findAllAdm( @Query() paginationDto: PaginationDto ) {
    return this.partesService.findAllAdm( paginationDto );
  }


  @Get('admin/:id')
  findOne(@Param('id') id: string) {
    return this.partesService.findOne(id);
  }

  @Patch('admin')
  update(@Body() updateParteDto: UpdateParteDto) {
    return this.partesService.update(updateParteDto);
  }

  @Delete('admin/:id')
  remove(@Param('id') id: string) {
    return this.partesService.remove(id);
  }
}
