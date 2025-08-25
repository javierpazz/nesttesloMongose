import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ProveedoresService } from './proveedores.service';
import { CreateProveedoreDto } from './dto/create-proveedore.dto';
import { UpdateProveedoreDto } from './dto/update-proveedore.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';

@Controller('proveedores')
export class ProveedoresController {
  constructor(private readonly proveedoresService: ProveedoresService) {}

  @Post('admin')
  create(@Body() createProveedoreDto: CreateProveedoreDto) {
      console.log('Body crudo:', createProveedoreDto);
    return this.proveedoresService.create(createProveedoreDto);
  }

  @Get('admin')
  findAllAdm( @Query() paginationDto: PaginationDto ) {
    return this.proveedoresService.findAllAdm( paginationDto );
  }


  @Get('admin/:id')
  findOne(@Param('id') id: string) {
    return this.proveedoresService.findOne(id);
  }

  @Patch('admin')
  update(@Body() updateProveedoreDto: UpdateProveedoreDto) {
    return this.proveedoresService.update(updateProveedoreDto);
  }

  @Delete('admin/:id')
  remove(@Param('id') id: string) {
    return this.proveedoresService.remove(id);
  }
}
