import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CustomersService } from './customers.service';
import { CustomersController } from './customers.controller';
import { Customer, CustomerSchema } from './entities/customer.entity';
import { InvoicesModule } from 'src/invoices/invoices.module';

@Module({
  controllers: [CustomersController],
  providers: [CustomersService],
  imports: [

        InvoicesModule,

        MongooseModule.forFeature([
        {
          name: Customer.name,
          schema: CustomerSchema,
        },
      ]),
    ],
    exports: [ MongooseModule ]
  
})
export class CustomersModule {}
