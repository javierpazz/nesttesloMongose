import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { Product } from './entities/product.entity';


import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';


@Injectable()
export class ProductsService {

  constructor(
    
    @InjectModel( Product.name )
    private readonly productModel: Model<Product>,

  ) {}





  async create(createProductDto: CreateProductDto) {
    createProductDto.title = createProductDto.title.toLocaleLowerCase();
    const { _id, ...rest } = createProductDto;
    try {
      const product = await this.productModel.create( rest );
      return product;
      
    } catch (error) {
      this.handleExceptions( error );
    }


  }
  async findAllAdm( paginationDto: PaginationDto ) {
  // isAuth,
  // // isAdmin,
    const { limit = 10, offset = 0 } = paginationDto;

    const configuraciones = await this.productModel.find()
        .sort({ title: 'asc' })
        .lean();

      return configuraciones;
  }

//////////////////PARA ECOMERCE

  // async findAll( paginationDto: PaginationDto ) {
  // // isAuth,
  // // // isAdmin,
  //   const { limit = 10, offset = 0 } = paginationDto;

  //   // return this.productModel.find()
  //   const products = await this.productModel.find()
  //   // .limit( limit )
  //   // .skip( offset )
  //   // .sort({
  //   //   no: 1
  //   // })
  //   .select('-__v');

  // return {
  //     total: await this.productModel.countDocuments(),
  //     limit,
  //     offset,
  //     products,
  //   };
  // }
//////////////////PARA ECOMERCE



  async findOne(term: string) {
    
    let product: Product;
    if ( term ) {
      product = await this.productModel.findOne({ codCon: term });
    }

    if ( !product && isValidObjectId( term ) ) {
      product = await this.productModel.findById( term );
    }

    if ( !product ) {
      product = await this.productModel.findOne({ title: term.toLowerCase().trim() })
    }


    if ( !product ) 
      throw new NotFoundException(`Product with id, title or no "${ term }" not found`);
    

    return product;

  }

  async update(updateProductDto: UpdateProductDto) {

    const productB = await this.findOne( updateProductDto._id );
    if ( updateProductDto.title )
      updateProductDto.title = updateProductDto.title.toUpperCase();
    
    try {
      await productB.updateOne( updateProductDto );
      return { ...productB.toJSON(), ...updateProductDto };
      
    } catch (error) {
      this.handleExceptions( error );
    }
  }



  async remove(id: string) {
    if ( !isValidObjectId( id ) ) {
      throw new BadRequestException(`id "${ id }" not Valid`);
    }
    
    const { deletedCount } = await this.productModel.deleteOne({ _id: id });
    if ( deletedCount === 0 )
      throw new BadRequestException(`Registro with id "${ id }" not found`);

    return;




  }

  private handleExceptions( error: any ) {
    if ( error.code === 11000 ) {
      throw new BadRequestException(`Product exists in db ${ JSON.stringify( error.keyValue ) }`);
    }
    console.log(error);
    throw new InternalServerErrorException(`Can't create Product - Check server logs`);
  }



}
