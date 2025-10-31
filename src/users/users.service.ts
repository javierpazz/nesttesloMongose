import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { User } from './entities/user.entity';
import { Order } from 'src/invoices/entities/invoice.entity';


import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';


@Injectable()
export class UsersService {

  constructor(
    
    @InjectModel( User.name )
    private readonly userModel: Model<User>,

    @InjectModel( Order.name )
    private readonly orderModel: Model<Order>,

  ) {}





  async create(createUserDto: CreateUserDto) {
    createUserDto.name = createUserDto.name.toLocaleLowerCase();
    const { _id, ...rest } = createUserDto;
    try {
      const user = await this.userModel.create( rest );
      return user;
      
    } catch (error) {
      this.handleExceptions( error );
    }


  }
  async findAllAdm( paginationDto: PaginationDto ) {
  // isAuth,
  // // isAdmin,
    const { limit = 10, offset = 0 } = paginationDto;

    const configuraciones = await this.userModel.find()
        .sort({ name: 'asc' })
        .lean();

      return configuraciones;


  }

  async findOne(term: string) {
    
    let user: User;
    if ( term ) {
      user = await this.userModel.findOne({ codCon: term });
    }

    if ( !user && isValidObjectId( term ) ) {
      user = await this.userModel.findById( term );
    }

    if ( !user ) {
      user = await this.userModel.findOne({ name: term.toLowerCase().trim() })
    }


    if ( !user ) 
      throw new NotFoundException(`User with id, name or no "${ term }" not found`);
    

    return user;

  }

  async update(updateUserDto: UpdateUserDto) {

    const userB = await this.findOne( updateUserDto._id );
    if ( updateUserDto.name )
      updateUserDto.name = updateUserDto.name.toUpperCase();
    
    try {
      await userB.updateOne( updateUserDto );
      return { ...userB.toJSON(), ...updateUserDto };
      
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
      throw new BadRequestException(`"No Puede Borrar el Usuario "${ id }"por que tiene Movimientos con este Usuario "`);
      return;
    }
    
    const { deletedCount } = await this.userModel.deleteOne({ _id: id });
    if ( deletedCount === 0 )
      throw new BadRequestException(`Registro with id "${ id }" not found`);

    return;




  }

  private handleExceptions( error: any ) {
    if ( error.code === 11000 ) {
      throw new BadRequestException(`User exists in db ${ JSON.stringify( error.keyValue ) }`);
    }
    console.log(error);
    throw new InternalServerErrorException(`Can't create User - Check server logs`);
  }



}
