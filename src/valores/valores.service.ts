import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { Valuee } from './entities/valore.entity';
// import { Order } from 'src/invoices/entities/invoice.entity';


import { CreateValoreDto } from './dto/create-valore.dto';
import { UpdateValoreDto } from './dto/update-valore.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';


@Injectable()
export class ValoresService {

  constructor(
    
    @InjectModel( Valuee.name )
    private readonly valoreModel: Model<Valuee>,
    // @InjectModel( Order.name )
    // private readonly orderModel: Model<Order>,
  ) {}





  async create(createValoreDto: CreateValoreDto) {
    createValoreDto.desVal = createValoreDto.desVal.toLocaleLowerCase();
    const { _id, ...rest } = createValoreDto;
    try {
      const valore = await this.valoreModel.create( rest );
      return valore;
      
    } catch (error) {
      this.handleExceptions( error );
    }


  }
  async findAllAdm( paginationDto: PaginationDto ) {
  // isAuth,
  // // isAdmin,
    const { limit = 10, offset = 0 } = paginationDto;

    const configuraciones = await this.valoreModel.find()
        .sort({ desVal: 'asc' })
        .lean();

      return configuraciones;


  }

  async findOne(term: string) {
    
    let valore: Valuee;
    if ( term ) {
      valore = await this.valoreModel.findOne({ codCon: term });
    }

    if ( !valore && isValidObjectId( term ) ) {
      valore = await this.valoreModel.findById( term );
    }

    if ( !valore ) {
      valore = await this.valoreModel.findOne({ desVal: term.toLowerCase().trim() })
    }


    if ( !valore ) 
      throw new NotFoundException(`Valore with id, desVal or no "${ term }" not found`);
    

    return valore;

  }

  async update(updateValoreDto: UpdateValoreDto) {

    const valoreB = await this.findOne( updateValoreDto._id );
    if ( updateValoreDto.desVal )
      updateValoreDto.desVal = updateValoreDto.desVal.toUpperCase();
    
    try {
      await valoreB.updateOne( updateValoreDto );
      return { ...valoreB.toJSON(), ...updateValoreDto };
      
    } catch (error) {
      this.handleExceptions( error );
    }
  }



  async remove(id: string) {
    if ( !isValidObjectId( id ) ) {
      throw new BadRequestException(`id "${ id }" not Valid`);
    }
        
    // const invoices = await this.orderModel.findOne({id_client: id });
    // if (invoices) {
    //   throw new BadRequestException(`"No Puede Borrar el Cliente "${ id }"por que tiene Comprobantes con este cliente "`);
    //   return;
    // }
    
    const { deletedCount } = await this.valoreModel.deleteOne({ _id: id });
    if ( deletedCount === 0 )
      throw new BadRequestException(`Registro with id "${ id }" not found`);

    return;




  }

  private handleExceptions( error: any ) {
    if ( error.code === 11000 ) {
      throw new BadRequestException(`Valore exists in db ${ JSON.stringify( error.keyValue ) }`);
    }
    console.log(error);
    throw new InternalServerErrorException(`Can't create Valore - Check server logs`);
  }



}
