import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { EstadosordenService } from './estadosorden.service';
import { EstadosordenController } from './estadosorden.controller';
import { StateOrd, StateOrdSchema } from './entities/estadosorden.entity';

@Module({
  controllers: [EstadosordenController],
  providers: [EstadosordenService],
  imports: [
  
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
