import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User, UserSchema } from './entities/user.entity';
import { InvoicesModule } from 'src/invoices/invoices.module';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
  imports: [

          InvoicesModule,
    
      MongooseModule.forFeature([
        {
          name: User.name,
          schema: UserSchema,
        },
      ]),
    ],
    exports: [ MongooseModule ]
  
})
export class UsersModule {}
