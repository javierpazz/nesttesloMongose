import { join } from 'path';

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
// import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';

import { ServeStaticModule } from '@nestjs/serve-static';

// import { ProductsModule } from './products/products.module';
// import { CommonModule } from './common/common.module';
// import { SeedModule } from './seed/seed.module';
// import { FilesModule } from './files/files.module';
// import { OrdersModule } from './orders/orders.module';
import { AuthModule } from './auth/auth.module';
import { ConfigurationsModule } from './configurations/configurations.module';
import { ProductsModule } from './products/products.module';
import { PartesModule } from './partes/partes.module';
import { InstrumentosModule } from './instrumentos/instrumentos.module';
import { UsersModule } from './users/users.module';
import { CustomersModule } from './customers/customers.module';
import { ProveedoresModule } from './proveedores/proveedores.module';
import { ValoresModule } from './valores/valores.module';
import { EncargadosModule } from './encargados/encargados.module';
import { EstadosordenModule } from './estadosorden/estadosorden.module';
import { InvoicesModule } from './invoices/invoices.module';

@Module({
  imports: [
    ConfigModule.forRoot(),

    // MongooseModule.forRoot('mongodb://localhost:27017/escri'),
    MongooseModule.forRoot('mongodb://localhost:27017/nestteslo'),

    // TypeOrmModule.forRoot({
    //   type: 'postgres',
    //   host: process.env.DB_HOST,
    //   port: +process.env.DB_PORT,
    //   database: process.env.DB_NAME,
    //   username: process.env.DB_USERNAME,
    //   password: process.env.DB_PASSWORD,      
    //   autoLoadEntities: true,
    //   synchronize: true,
    // }),

    ServeStaticModule.forRoot({
      rootPath: join(__dirname,'..','public'), 
    }),
/////pasar moongose
    // ProductsModule,

    // CommonModule,

    // SeedModule,

    // FilesModule,

    // OrdersModule,
/////pasar moongose

    AuthModule,
    ConfigurationsModule,
    ProductsModule,
    PartesModule,
    InstrumentosModule,
    UsersModule,
    CustomersModule,
    ProveedoresModule,
    ValoresModule,
    EncargadosModule,
    EstadosordenModule,
    InvoicesModule,

  ],
})
export class AppModule {}
