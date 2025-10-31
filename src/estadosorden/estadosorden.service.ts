import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { StateOrd } from './entities/estadosorden.entity';
import { Order } from 'src/invoices/entities/invoice.entity';


import { CreateStateOrdDto } from './dto/create-estadosorden.dto';
import { UpdateEstadosordenDto } from './dto/update-estadosorden.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';


@Injectable()
export class EstadosordenService {

  constructor(
    
    @InjectModel( StateOrd.name )
    private readonly estadosordenModel: Model<StateOrd>,
    @InjectModel( Order.name )
    private readonly orderModel: Model<Order>,
  ) {}





  async create(createEstadosordenDto: CreateStateOrdDto) {
    createEstadosordenDto.name = createEstadosordenDto.name.toLocaleLowerCase();
    const { _id, ...rest } = createEstadosordenDto;
    try {
      const estadosorden = await this.estadosordenModel.create( rest );
      return estadosorden;
      
    } catch (error) {
      this.handleExceptions( error );
    }


  }
  async findAllAdm( paginationDto: PaginationDto ) {
  // isAuth,
  // // isAdmin,
    const { limit = 10, offset = 0 } = paginationDto;

    const configuraciones = await this.estadosordenModel.find()
        .sort({ name: 'asc' })
        .lean();

      return configuraciones;


  }

  async findOne(term: string) {
    
    let estadosorden: StateOrd;
    if ( term ) {
      estadosorden = await this.estadosordenModel.findOne({ codCon: term });
    }

    if ( !estadosorden && isValidObjectId( term ) ) {
      estadosorden = await this.estadosordenModel.findById( term );
    }

    if ( !estadosorden ) {
      estadosorden = await this.estadosordenModel.findOne({ name: term.toLowerCase().trim() })
    }


    if ( !estadosorden ) 
      throw new NotFoundException(`Estadosorden with id, name or no "${ term }" not found`);
    

    return estadosorden;

  }

  async update(updateEstadosordenDto: UpdateEstadosordenDto) {

    const estadosordenB = await this.findOne( updateEstadosordenDto._id );
    if ( updateEstadosordenDto.name )
      updateEstadosordenDto.name = updateEstadosordenDto.name.toUpperCase();
    
    try {
      await estadosordenB.updateOne( updateEstadosordenDto );
      return { ...estadosordenB.toJSON(), ...updateEstadosordenDto };
      
    } catch (error) {
      this.handleExceptions( error );
    }
  }



  async remove(id: string) {
    if ( !isValidObjectId( id ) ) {
      throw new BadRequestException(`id "${ id }" not Valid`);
    }
        
    const invoices = await this.orderModel.findOne({id_instru: id });
    if (invoices) {
      throw new BadRequestException(`"No Puede Borrar "${ id }"por que tiene Movimientos con este Estado "`);
      return;
    }
    const { deletedCount } = await this.estadosordenModel.deleteOne({ _id: id });
    if ( deletedCount === 0 )
      throw new BadRequestException(`Registro with id "${ id }" not found`);

    return;




  }

  private handleExceptions( error: any ) {
    if ( error.code === 11000 ) {
      throw new BadRequestException(`Estadosorden exists in db ${ JSON.stringify( error.keyValue ) }`);
    }
    console.log(error);
    throw new InternalServerErrorException(`Can't create Estadosorden - Check server logs`);
  }



}
