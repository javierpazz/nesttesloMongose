import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { Configuration } from './entities/configuration.entity';
import { Order } from 'src/invoices/entities/invoice.entity';


import { CreateConfigurationDto } from './dto/create-configuration.dto';
import { UpdateConfigurationDto } from './dto/update-configuration.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';


@Injectable()
export class ConfigurationsService {

  constructor(
    
    @InjectModel( Configuration.name )
    private readonly configurationModel: Model<Configuration>,
    @InjectModel( Order.name )
    private readonly orderModel: Model<Order>,
  ) {}





  async create(createConfigurationDto: CreateConfigurationDto) {
    createConfigurationDto.name = createConfigurationDto.name.toLocaleLowerCase();
    const { _id, ...rest } = createConfigurationDto;
    try {
      const configuration = await this.configurationModel.create( rest );
      return configuration;
      
    } catch (error) {
      this.handleExceptions( error );
    }


  }

  async findAll( paginationDto: PaginationDto ) {
  // isAuth,
  // // isAdmin,
    const { limit = 10, offset = 0 } = paginationDto;

    const configurations = await this.configurationModel.find()
    .limit( limit )
    .skip( offset )
    // .sort({
    //   no: 1
    // })
    .select('-__v');

  return {
      total: await this.configurationModel.countDocuments(),
      limit,
      offset,
      configurations,
    };
  }
  async findAllAdm( paginationDto: PaginationDto ) {
  // isAuth,
  // // isAdmin,
    const { limit = 10, offset = 0 } = paginationDto;

    // return this.configurationModel.find()
    const configuraciones = await this.configurationModel.find()
    // .limit( limit )
    // .skip( offset )
    // .sort({
    //   no: 1
    // })
    // .select('-__v');
        .sort({ name: 'asc' })
        .lean();

      return configuraciones;


  }

  // findOne(id: number) {
  async findOne(term: string) {
    
    let configuration: Configuration;
    if ( term ) {
      configuration = await this.configurationModel.findOne({ codCon: term });
    }

    // MongoID
    if ( !configuration && isValidObjectId( term ) ) {
      configuration = await this.configurationModel.findById( term );
    }

    // Name
    if ( !configuration ) {
      configuration = await this.configurationModel.findOne({ name: term.toLowerCase().trim() })
    }


    if ( !configuration ) 
      throw new NotFoundException(`Configuration with id, name or no "${ term }" not found`);
    

    return configuration;

  }

  async update(updateConfigurationDto: UpdateConfigurationDto) {

    const configurationB = await this.findOne( updateConfigurationDto._id );
    if ( updateConfigurationDto.name )
      updateConfigurationDto.name = updateConfigurationDto.name.toUpperCase();
    
    try {
      await configurationB.updateOne( updateConfigurationDto );
      return { ...configurationB.toJSON(), ...updateConfigurationDto };
      
    } catch (error) {
      this.handleExceptions( error );
    }
  }



  async remove(id: string) {
    if ( !isValidObjectId( id ) ) {
        // return res.status(400).json({ message: 'El id del Punto Venta no es válido' });
      throw new BadRequestException(`id "${ id }" not Valid`);
    }
    
    const invoices = await this.orderModel.findOne({
            $or: [
                { id_config: id },
                { id_config2:id }
            ]
            });

    if (invoices) {
      throw new BadRequestException(`"No Puede Borrar "${ id }"por que tiene Movimientos con este Registro "`);

      return;
    }

    // const receipts = await Receipt.findOne({id_config: req.params.id })
    // if (receipts) {
    //   res.status(404).send({ message: 'No Puede Borrar por que tiene Recibos con este Punto de Venta' });
    //   return;
    // }

    const { deletedCount } = await this.configurationModel.deleteOne({ _id: id });
    if ( deletedCount === 0 )
      throw new BadRequestException(`Registro with id "${ id }" not found`);

    return;




  }

  private handleExceptions( error: any ) {
    if ( error.code === 11000 ) {
      throw new BadRequestException(`Configuration exists in db ${ JSON.stringify( error.keyValue ) }`);
    }
    console.log(error);
    throw new InternalServerErrorException(`Can't create Configuration - Check server logs`);
  }



}
