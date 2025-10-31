import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { EstadosordenService } from './estadosorden.service';
import { EstadosordenController } from './estadosorden.controller';
import { StateOrd, StateOrdSchema } from './entities/estadosorden.entity';
import { InvoicesModule } from 'src/invoices/invoices.module';

@Module({
  controllers: [EstadosordenController],
  providers: [EstadosordenService],
  imports: [

          InvoicesModule,
    
      MongooseModule.forFeature([
        {
          name: StateOrd.name,
          schema: StateOrdSchema,
        },
      ]),
    ],
    exports: [ MongooseModule ]
  
})
export class EstadosordenModule {}
