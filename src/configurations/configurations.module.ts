import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigurationsService } from './configurations.service';
import { ConfigurationsController } from './configurations.controller';
import { Configuration, ConfigurationSchema } from './entities/configuration.entity';

@Module({
  controllers: [ConfigurationsController],
  providers: [ConfigurationsService],
  imports: [
  
      // TypeOrmModule.forFeature([ User ]),
  
      MongooseModule.forFeature([
        {
          name: Configuration.name,
          schema: ConfigurationSchema,
        },
      ]),
    ],
    exports: [ MongooseModule ]
  
})
export class ConfigurationsModule {}
