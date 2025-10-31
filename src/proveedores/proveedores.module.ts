import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProveedoresService } from './proveedores.service';
import { ProveedoresController } from './proveedores.controller';
import { Supplier, SupplierSchema } from './entities/proveedore.entity';
import { InvoicesModule } from 'src/invoices/invoices.module';

@Module({
  controllers: [ProveedoresController],
  providers: [ProveedoresService],
  imports: [
  
              InvoicesModule,
    
      MongooseModule.forFeature([
        {
          name: Supplier.name,
          schema: SupplierSchema,
        },
      ]),
    ],
    exports: [ MongooseModule ]
  
})
export class ProveedoresModule {}
