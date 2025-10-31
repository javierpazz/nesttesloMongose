import { Controller, Get, Post, Body, Patch, Param, Delete, Put, Query } from '@nestjs/common';
import { InvoicesService } from './invoices.service';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';

@Controller('invoices')
export class InvoicesController {
  constructor(private readonly invoicesService: InvoicesService) {}

  @Put('remModEsc/:id')
  updateVal(@Param('id') id: string, @Body() createInvoiceDto: any) {
    // console.log(createInvoiceDto)
    return this.invoicesService.updateVal(id, createInvoiceDto);
  }

  @Post('remEsc')
  create(@Body() createInvoiceDto: any) {
    return this.invoicesService.create(createInvoiceDto);
  }


@Get('searchremSEsc')
findAll(
  @Query('order') order?: string,
  @Query('fech1') fech11?: string,
  @Query('fech2') fech22?: string,
  @Query('configuracion') configuracion?: string,
  @Query('usuario') usuario?: string,
  @Query('customer') customer?: string,
  @Query('instru') instru?: string,
  @Query('parte') parte?: string,
  @Query('product') product?: string,
  @Query('estado') estado?: string,
  @Query('registro') registro?: string,
  @Query('obser') obser?: string,
) {
  return this.invoicesService.findAll({
    order,
    fech11,
    fech22,
    configuracion,
    usuario,
    customer,
    instru,
    parte,
    product,
    estado,
    registro,
    obser,
  });
}




  @Get('diligencias')
  findAllDil(
   @Query('order') order?: string,
  @Query('fech1') fech11?: string,
  @Query('fech2') fech22?: string,
  @Query('configuracion') configuracion?: string,
  @Query('usuario') usuario?: string,
  @Query('customer') customer?: string,
  @Query('instru') instru?: string,
  @Query('parte') parte?: string,
  @Query('product') product?: string,
  @Query('estado') estado?: string,
  @Query('registro') registro?: string,
  @Query('obser') obser?: string,
) {
  return this.invoicesService.findAllDil({
    order,
    fech11,
    fech22,
    configuracion,
    usuario,
    customer,
    instru,
    parte,
    product,
    estado,
    registro,
    obser,
  });
}


  @Get('getorderbyid/:id')
  findOne(@Param('id') id: string) {
    return this.invoicesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateInvoiceDto: UpdateInvoiceDto) {
    return this.invoicesService.update(+id, updateInvoiceDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.invoicesService.remove(id);
  }


}
