import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { Customer } from './entities/customer.entity';
import { Order } from 'src/invoices/entities/invoice.entity';


import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';


@Injectable()
export class CustomersService {

  constructor(
    
    @InjectModel( Customer.name )
    private readonly customerModel: Model<Customer>,

    @InjectModel( Order.name )
    private readonly orderModel: Model<Order>,


  ) {}





  async create(createCustomerDto: CreateCustomerDto) {
    createCustomerDto.nameCus = createCustomerDto.nameCus.toLocaleLowerCase();
    const { _id, ...rest } = createCustomerDto;
    try {
      const customer = await this.customerModel.create( rest );
      return customer;
      
    } catch (error) {
      this.handleExceptions( error );
    }


  }
  async findAllAdm( paginationDto: PaginationDto ) {
  // isAuth,
  // // isAdmin,
    const { limit = 10, offset = 0 } = paginationDto;

    const configuraciones = await this.customerModel.find()
        .sort({ name: 'asc' })
        .lean();

      return configuraciones;


  }

  async findOne(term: string) {
    
    let customer: Customer;
    if ( term ) {
      customer = await this.customerModel.findOne({ codCon: term });
    }

    if ( !customer && isValidObjectId( term ) ) {
      customer = await this.customerModel.findById( term );
    }

    if ( !customer ) {
      customer = await this.customerModel.findOne({ name: term.toLowerCase().trim() })
    }


    if ( !customer ) 
      throw new NotFoundException(`Customer with id, name or no "${ term }" not found`);
    

    return customer;

  }

  async update(updateCustomerDto: UpdateCustomerDto) {

    const customerB = await this.findOne( updateCustomerDto._id );
    if ( updateCustomerDto.nameCus )
      updateCustomerDto.nameCus = updateCustomerDto.nameCus.toUpperCase();
    
    try {
      await customerB.updateOne( updateCustomerDto );
      return { ...customerB.toJSON(), ...updateCustomerDto };
      
    } catch (error) {
      this.handleExceptions( error );
    }
  }



  async remove(id: string) {
    if ( !isValidObjectId( id ) ) {
      throw new BadRequestException(`id "${ id }" not Valid`);
    }

    const invoices = await this.orderModel.findOne({id_client: id });
    if (invoices) {
      throw new BadRequestException(`"No Puede Borrar el Cliente "${ id }"por que tiene Comprobantes con este cliente "`);
      return;
    }
    

    const { deletedCount } = await this.customerModel.deleteOne({ _id: id });
    if ( deletedCount === 0 )
      throw new BadRequestException(`Registro with id "${ id }" not found`);

    return;




  }

  private handleExceptions( error: any ) {
    if ( error.code === 11000 ) {
      throw new BadRequestException(`Customer exists in db ${ JSON.stringify( error.keyValue ) }`);
    }
    console.log(error);
    throw new InternalServerErrorException(`Can't create Customer - Check server logs`);
  }



}
