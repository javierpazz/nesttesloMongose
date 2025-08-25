import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PartesService } from './partes.service';
import { PartesController } from './partes.controller';
import { Parte, ParteSchema } from './entities/parte.entity';

@Module({
  controllers: [PartesController],
  providers: [PartesService],
  imports: [
  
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
