import { forwardRef, Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigurationsService } from './configurations.service';
import { ConfigurationsController } from './configurations.controller';
import { Configuration, ConfigurationSchema } from './entities/configuration.entity';
import { InvoicesModule } from 'src/invoices/invoices.module';

@Module({
  controllers: [ConfigurationsController],
  providers: [ConfigurationsService],
  imports: [
  
      // InvoicesModule,
      forwardRef(() => InvoicesModule), 
      MongooseModule.forFeature([
        {
          name: Configuration.name,
          schema: ConfigurationSchema,
        },
      ]),
    ],
    exports: [ MongooseModule, ConfigurationsService ]
  
})
export class ConfigurationsModule {}
