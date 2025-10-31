import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { Parte } from './entities/parte.entity';
import { Order } from 'src/invoices/entities/invoice.entity';


import { CreateParteDto } from './dto/create-parte.dto';
import { UpdateParteDto } from './dto/update-parte.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';


@Injectable()
export class PartesService {

  constructor(
    
    @InjectModel( Parte.name )
    private readonly parteModel: Model<Parte>,

    @InjectModel( Order.name )
    private readonly orderModel: Model<Order>,

  ) {}





  async create(createParteDto: CreateParteDto) {
    createParteDto.name = createParteDto.name.toLocaleLowerCase();
    const { _id, ...rest } = createParteDto;
    try {
      const parte = await this.parteModel.create( rest );
      return parte;
      
    } catch (error) {
      this.handleExceptions( error );
    }


  }
  async findAllAdm( paginationDto: PaginationDto ) {
  // isAuth,
  // // isAdmin,
    const { limit = 10, offset = 0 } = paginationDto;

    const configuraciones = await this.parteModel.find()
        .sort({ name: 'asc' })
        .lean();

      return configuraciones;


  }

  async findOne(term: string) {
    
    let parte: Parte;
    if ( term ) {
      parte = await this.parteModel.findOne({ codCon: term });
    }

    if ( !parte && isValidObjectId( term ) ) {
      parte = await this.parteModel.findById( term );
    }

    if ( !parte ) {
      parte = await this.parteModel.findOne({ name: term.toLowerCase().trim() })
    }


    if ( !parte ) 
      throw new NotFoundException(`Parte with id, name or no "${ term }" not found`);
    

    return parte;

  }

  async update(updateParteDto: UpdateParteDto) {

    const parteB = await this.findOne( updateParteDto._id );
    if ( updateParteDto.name )
      updateParteDto.name = updateParteDto.name.toUpperCase();
    
    try {
      await parteB.updateOne( updateParteDto );
      return { ...parteB.toJSON(), ...updateParteDto };
      
    } catch (error) {
      this.handleExceptions( error );
    }
  }



  async remove(id: string) {
    if ( !isValidObjectId( id ) ) {
      throw new BadRequestException(`id "${ id }" not Valid`);
    }

    
    const invoices = await this.orderModel.findOne({id_parte: id });
    if (invoices) {
      throw new BadRequestException(`"No Puede Borrar "${ id }"por que tiene Movimientos con esta Parte "`);
      return;
    }
    

    
    const { deletedCount } = await this.parteModel.deleteOne({ _id: id });
    if ( deletedCount === 0 )
      throw new BadRequestException(`Registro with id "${ id }" not found`);

    return;




  }

  private handleExceptions( error: any ) {
    if ( error.code === 11000 ) {
      throw new BadRequestException(`Parte exists in db ${ JSON.stringify( error.keyValue ) }`);
    }
    console.log(error);
    throw new InternalServerErrorException(`Can't create Parte - Check server logs`);
  }



}
