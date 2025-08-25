import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post('admin')
  create(@Body() createProductDto: any) {
    return this.productsService.create(createProductDto);
  }

  @Get('admin')
  findAllAdm( @Query() paginationDto: PaginationDto ) {
    return this.productsService.findAllAdm( paginationDto );
  }


  @Get('admin/:id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  @Patch('admin')
  update(@Body() updateProductDto: any) {
    return this.productsService.update(updateProductDto);
  }

  @Delete('admin/:id')
  remove(@Param('id') id: string) {
    return this.productsService.remove(id);
  }
}
