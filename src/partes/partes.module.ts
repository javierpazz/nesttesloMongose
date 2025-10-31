import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PartesService } from './partes.service';
import { PartesController } from './partes.controller';
import { Parte, ParteSchema } from './entities/parte.entity';
import { InvoicesModule } from 'src/invoices/invoices.module';

@Module({
  controllers: [PartesController],
  providers: [PartesService],
  imports: [
  
      InvoicesModule,
    
      MongooseModule.forFeature([
        {
          name: Parte.name,
          schema: ParteSchema,
        },
      ]),
    ],
    exports: [ MongooseModule ]
  
})
export class PartesModule {}
