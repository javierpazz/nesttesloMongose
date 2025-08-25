import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { Instrumento } from './entities/instrumento.entity';


import { CreateInstrumentoDto } from './dto/create-instrumento.dto';
import { UpdateInstrumentoDto } from './dto/update-instrumento.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';


@Injectable()
export class InstrumentosService {

  constructor(
    
    @InjectModel( Instrumento.name )
    private readonly instrumentoModel: Model<Instrumento>,

  ) {}





  async create(createInstrumentoDto: CreateInstrumentoDto) {
    createInstrumentoDto.name = createInstrumentoDto.name.toLocaleLowerCase();
    const { _id, ...rest } = createInstrumentoDto;
    try {
      const instrumento = await this.instrumentoModel.create( rest );
      return instrumento;
      
    } catch (error) {
      this.handleExceptions( error );
    }


  }
  async findAllAdm( paginationDto: PaginationDto ) {
  // isAuth,
  // // isAdmin,
    const { limit = 10, offset = 0 } = paginationDto;

    const configuraciones = await this.instrumentoModel.find()
        .sort({ name: 'asc' })
        .lean();

      return configuraciones;


  }

  async findOne(term: string) {
    
    let instrumento: Instrumento;
    if ( term ) {
      instrumento = await this.instrumentoModel.findOne({ codCon: term });
    }

    if ( !instrumento && isValidObjectId( term ) ) {
      instrumento = await this.instrumentoModel.findById( term );
    }

    if ( !instrumento ) {
      instrumento = await this.instrumentoModel.findOne({ name: term.toLowerCase().trim() })
    }


    if ( !instrumento ) 
      throw new NotFoundException(`Instrumento with id, name or no "${ term }" not found`);
    

    return instrumento;

  }

  async update(updateInstrumentoDto: UpdateInstrumentoDto) {

    const instrumentoB = await this.findOne( updateInstrumentoDto._id );
    if ( updateInstrumentoDto.name )
      updateInstrumentoDto.name = updateInstrumentoDto.name.toUpperCase();
    
    try {
      await instrumentoB.updateOne( updateInstrumentoDto );
      return { ...instrumentoB.toJSON(), ...updateInstrumentoDto };
      
    } catch (error) {
      this.handleExceptions( error );
    }
  }



  async remove(id: string) {
    if ( !isValidObjectId( id ) ) {
      throw new BadRequestException(`id "${ id }" not Valid`);
    }
    
    const { deletedCount } = await this.instrumentoModel.deleteOne({ _id: id });
    if ( deletedCount === 0 )
      throw new BadRequestException(`Registro with id "${ id }" not found`);

    return;




  }

  private handleExceptions( error: any ) {
    if ( error.code === 11000 ) {
      throw new BadRequestException(`Instrumento exists in db ${ JSON.stringify( error.keyValue ) }`);
    }
    console.log(error);
    throw new InternalServerErrorException(`Can't create Instrumento - Check server logs`);
  }



}
