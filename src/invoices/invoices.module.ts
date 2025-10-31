import { forwardRef, Module } from '@nestjs/common';
import { InvoicesService } from './invoices.service';
import { InvoicesController } from './invoices.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Order, OrderSchema } from './entities/invoice.entity';
import { ConfigurationsModule } from 'src/configurations/configurations.module';

@Module({
  controllers: [InvoicesController],
  providers: [InvoicesService],
    imports: [

        // ConfigurationsModule,
        forwardRef(() => ConfigurationsModule),      
        MongooseModule.forFeature([
          {
            name: Order.name,
            schema: OrderSchema,
          },
        ]),
      ],
      exports: [ MongooseModule, InvoicesService ]
  
})
export class InvoicesModule {}
