import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { InstrumentosService } from './instrumentos.service';
import { InstrumentosController } from './instrumentos.controller';
import { Instrumento, InstrumentoSchema } from './entities/instrumento.entity';

@Module({
  controllers: [InstrumentosController],
  providers: [InstrumentosService],
  imports: [
  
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
