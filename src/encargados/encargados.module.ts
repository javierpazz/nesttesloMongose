import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { EncargadosService } from './encargados.service';
import { EncargadosController } from './encargados.controller';
import { Encargado, EncargadoSchema } from './entities/encargado.entity';
import { InvoicesModule } from 'src/invoices/invoices.module';

@Module({
  controllers: [EncargadosController],
  providers: [EncargadosService],
  imports: [
  
              InvoicesModule,
    
      MongooseModule.forFeature([
        {
          name: Encargado.name,
          schema: EncargadoSchema,
        },
      ]),
    ],
    exports: [ MongooseModule ]
  
})
export class EncargadosModule {}
