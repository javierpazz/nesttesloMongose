import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { Encargado } from './entities/encargado.entity';
import { Order } from 'src/invoices/entities/invoice.entity';


import { CreateEncargadoDto } from './dto/create-encargado.dto';
import { UpdateEncargadoDto } from './dto/update-encargado.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';


@Injectable()
export class EncargadosService {

  constructor(
    
    @InjectModel( Encargado.name )
    private readonly encargadoModel: Model<Encargado>,
    @InjectModel( Order.name )
    private readonly orderModel: Model<Order>,
  ) {}





  async create(createEncargadoDto: CreateEncargadoDto) {
    createEncargadoDto.name = createEncargadoDto.name.toLocaleLowerCase();
    const { _id, ...rest } = createEncargadoDto;
    try {
      const encargado = await this.encargadoModel.create( rest );
      return encargado;
      
    } catch (error) {
      this.handleExceptions( error );
    }


  }
  async findAllAdm( paginationDto: PaginationDto ) {
  // isAuth,
  // // isAdmin,
    const { limit = 10, offset = 0 } = paginationDto;

    const configuraciones = await this.encargadoModel.find()
        .sort({ name: 'asc' })
        .lean();

      return configuraciones;


  }

  async findOne(term: string) {
    
    let encargado: Encargado;
    if ( term ) {
      encargado = await this.encargadoModel.findOne({ codCon: term });
    }

    if ( !encargado && isValidObjectId( term ) ) {
      encargado = await this.encargadoModel.findById( term );
    }

    if ( !encargado ) {
      encargado = await this.encargadoModel.findOne({ name: term.toLowerCase().trim() })
    }


    if ( !encargado ) 
      throw new NotFoundException(`Encargado with id, name or no "${ term }" not found`);
    

    return encargado;

  }

  async update(updateEncargadoDto: UpdateEncargadoDto) {

    const encargadoB = await this.findOne( updateEncargadoDto._id );
    if ( updateEncargadoDto.name )
      updateEncargadoDto.name = updateEncargadoDto.name.toUpperCase();
    
    try {
      await encargadoB.updateOne( updateEncargadoDto );
      return { ...encargadoB.toJSON(), ...updateEncargadoDto };
      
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
      throw new BadRequestException(`"No Puede Borrar "${ id }"por que tiene Movimientos con este Encargado "`);
      return;
    }
    const { deletedCount } = await this.encargadoModel.deleteOne({ _id: id });
    if ( deletedCount === 0 )
      throw new BadRequestException(`Registro with id "${ id }" not found`);

    return;




  }

  private handleExceptions( error: any ) {
    if ( error.code === 11000 ) {
      throw new BadRequestException(`Encargado exists in db ${ JSON.stringify( error.keyValue ) }`);
    }
    console.log(error);
    throw new InternalServerErrorException(`Can't create Encargado - Check server logs`);
  }



}
