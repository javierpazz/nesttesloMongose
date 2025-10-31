import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { InstrumentosService } from './instrumentos.service';
import { InstrumentosController } from './instrumentos.controller';
import { Instrumento, InstrumentoSchema } from './entities/instrumento.entity';
import { InvoicesModule } from 'src/invoices/invoices.module';

@Module({
  controllers: [InstrumentosController],
  providers: [InstrumentosService],
  imports: [
  
          InvoicesModule,
    
      MongooseModule.forFeature([
        {
          name: Instrumento.name,
          schema: InstrumentoSchema,
        },
      ]),
    ],
    exports: [ MongooseModule ]
  
})
export class InstrumentosModule {}
