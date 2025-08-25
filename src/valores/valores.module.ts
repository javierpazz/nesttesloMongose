import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ValoresService } from './valores.service';
import { ValoresController } from './valores.controller';
import { Valuee, ValueeSchema } from './entities/valore.entity';

@Module({
  controllers: [ValoresController],
  providers: [ValoresService],
  imports: [
  
      MongooseModule.forFeature([
        {
          name: Valuee.name,
          schema: ValueeSchema,
        },
      ]),
    ],
    exports: [ MongooseModule ]
  
})
export class ValoresModule {}
