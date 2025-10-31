import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { Supplier } from './entities/proveedore.entity';
import { Order } from 'src/invoices/entities/invoice.entity';


import { CreateProveedoreDto } from './dto/create-proveedore.dto';
import { UpdateProveedoreDto } from './dto/update-proveedore.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';


@Injectable()
export class ProveedoresService {

  constructor(
    
    @InjectModel( Supplier.name )
    private readonly proveedoreModel: Model<Supplier>,

    @InjectModel( Order.name )
    private readonly orderModel: Model<Order>,
  ) {}





  async create(createProveedoreDto: CreateProveedoreDto) {
    createProveedoreDto.name = createProveedoreDto.name.toLocaleLowerCase();
    const { _id, ...rest } = createProveedoreDto;
    try {
      const proveedore = await this.proveedoreModel.create( rest );
      return proveedore;
      
    } catch (error) {
      this.handleExceptions( error );
    }


  }
  async findAllAdm( paginationDto: PaginationDto ) {
  // isAuth,
  // // isAdmin,
    const { limit = 10, offset = 0 } = paginationDto;

    const configuraciones = await this.proveedoreModel.find()
        .sort({ name: 'asc' })
        .lean();

      return configuraciones;


  }

  async findOne(term: string) {
    
    let proveedore: Supplier;
    if ( term ) {
      proveedore = await this.proveedoreModel.findOne({ codCon: term });
    }

    if ( !proveedore && isValidObjectId( term ) ) {
      proveedore = await this.proveedoreModel.findById( term );
    }

    if ( !proveedore ) {
      proveedore = await this.proveedoreModel.findOne({ name: term.toLowerCase().trim() })
    }


    if ( !proveedore ) 
      throw new NotFoundException(`Proveedore with id, name or no "${ term }" not found`);
    

    return proveedore;

  }

  async update(updateProveedoreDto: UpdateProveedoreDto) {

    const proveedoreB = await this.findOne( updateProveedoreDto._id );
    if ( updateProveedoreDto.name )
      updateProveedoreDto.name = updateProveedoreDto.name.toUpperCase();
    
    try {
      await proveedoreB.updateOne( updateProveedoreDto );
      return { ...proveedoreB.toJSON(), ...updateProveedoreDto };
      
    } catch (error) {
      this.handleExceptions( error );
    }
  }



  async remove(id: string) {
    if ( !isValidObjectId( id ) ) {
      throw new BadRequestException(`id "${ id }" not Valid`);
    }

    const invoices = await this.orderModel.findOne({supplier: id });
    if (invoices) {
      throw new BadRequestException(`"No Puede Borrar el "${ id }"por que tiene Movimientos con este Proveedor"`);
      return;
    }
    
    const { deletedCount } = await this.proveedoreModel.deleteOne({ _id: id });
    if ( deletedCount === 0 )
      throw new BadRequestException(`Registro with id "${ id }" not found`);

    return;




  }

  private handleExceptions( error: any ) {
    if ( error.code === 11000 ) {
      throw new BadRequestException(`Proveedore exists in db ${ JSON.stringify( error.keyValue ) }`);
    }
    console.log(error);
    throw new InternalServerErrorException(`Can't create Proveedore - Check server logs`);
  }



}
