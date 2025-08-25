import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ConfigurationsService } from './configurations.service';
import { CreateConfigurationDto } from './dto/create-configuration.dto';
import { UpdateConfigurationDto } from './dto/update-configuration.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';

@Controller('configurations')
export class ConfigurationsController {
  constructor(private readonly configurationsService: ConfigurationsService) {}

  @Post('admin')
  create(@Body() createConfigurationDto: CreateConfigurationDto) {
    return this.configurationsService.create(createConfigurationDto);
  }

  @Get()
  findAll( @Query() paginationDto: PaginationDto ) {
    return this.configurationsService.findAll( paginationDto );
  }
  @Get('admin')
  findAllAdm( @Query() paginationDto: PaginationDto ) {
    return this.configurationsService.findAllAdm( paginationDto );
  }


  @Get('admin/:id')
  findOne(@Param('id') id: string) {
    return this.configurationsService.findOne(id);
  }

  @Patch('admin')
  update(@Body() updateConfigurationDto: UpdateConfigurationDto) {
    return this.configurationsService.update(updateConfigurationDto);
  }

  @Delete('admin/:id')
  remove(@Param('id') id: string) {
    return this.configurationsService.remove(id);
  }
}
