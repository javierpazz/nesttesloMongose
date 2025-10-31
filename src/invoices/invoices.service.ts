import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';

// import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { SortOrder } from 'mongoose';
import { Order, OrderSchema } from './entities/invoice.entity';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { Configuration } from 'src/configurations/entities/configuration.entity';

@Injectable()
export class InvoicesService {
  constructor(
    // @InjectModel(Order.name) private orderModel: Model<Order>

    
    @InjectModel( Order.name )
    private readonly orderModel: Model<Order>,
    @InjectModel( Configuration.name )
    private readonly configurationModel: Model<Configuration>,

  ) {}



  async create(createInvoiceDto: CreateInvoiceDto) {
    try {
    createInvoiceDto.id_client = createInvoiceDto.codCus;
    createInvoiceDto.id_parte = createInvoiceDto.codPar;
    createInvoiceDto.id_instru = createInvoiceDto.codIns;
    createInvoiceDto.id_config = createInvoiceDto.codCon;;

//////////////
      let remNumero;
      if (createInvoiceDto.remNum > 0) {
        remNumero = createInvoiceDto.remNum;
      } else {
        const configId = createInvoiceDto.codCon;
        // const configuracion = await Configuration.findById(configId).session(session);
        const configuracion = await this.configurationModel.findById(configId);
        if (configuracion) {
          configuracion.numIntRem += 1;
          // await configuracion.save({ session });
          await configuracion.save();
          remNumero = configuracion.numIntRem;
        } else {
          throw new Error('Configuración no encontrada');
        }
      }
//////////////

    createInvoiceDto.remNum = remNumero;    


      const invoice = await this.orderModel.create( createInvoiceDto );
      return {invoice};
      
    } catch (error) {
      this.handleExceptions( error );
    }


  }


async findAll(filters: {
  order?: string;
  fech11?: string;
  fech22?: string;
  configuracion?: string;
  usuario?: string;
  customer?: string;
  instru?: string;
  parte?: string;
  product?: string;
  estado?: string;
  registro?: string;
  obser?: string;
}) {
type SortOrder = 1 | -1 | 'asc' | 'desc' | 'ascending' | 'descending';

const {
  order,
  fech11,
  fech22,
  configuracion,
  usuario,
  customer,
  instru,
  parte,
  product,
  estado,
  registro,
  obser,
} = filters;

    const fech1 = fech11 ? new Date(fech11) : "" ;
    const fech2 = fech22 ? new Date(fech22) : "";

    const fechasFilter =
        !fech1 && !fech2 ? {}
      : !fech1 && fech2 ? {
                    remDat: {
                      $lte: fech2,
                    },
                  }
      : fech1 && !fech2 ? {
                    remDat: {
                      $gte: fech1,
                    },
                  }
      :                   {
                    remDat: {
                      $gte: fech1,
                      $lte: fech2,
                    },
                  };

    const parteFilter =
    parte && parte !== 'all'
        ? {
          id_parte: parte
          }
        : {};

    const instruFilter =
    instru && instru !== 'all'
        ? {
          id_instru: instru
          }
        : {};

    const productFilter =
    product && product !== 'all'
        ? {
          id_product: product
          }
        : {};


    const customerFilter =
    customer && customer !== 'all'
        ? {
          id_client: customer
          }
        : {};
    const configuracionFilter =
      configuracion && configuracion !== 'all'
        ? {
          id_config: configuracion
          }
        : {};
    const usuarioFilter =
      usuario && usuario !== 'all'
        ? {
          user: usuario
          }
        : {};

    const obserFilter =
      obser && obser !== 'all'
        ? {
        $or: [
          // { $text: { $search: obser } },
          { 'notes': { $regex: obser, $options: 'i' } },
          { 'orderItems.observ': { $regex: obser, $options: 'i' } }
        ]
              }
        : {};

    // const sortOrder =
    //     order === 'newest'
    //     ? { createdAt: -1 }
    //     : { createdAt: 1 };

    const sortOrder: { [key: string]: SortOrder } =
      order === 'newest'
        ? { createdAt: -1 }
        : { createdAt: 1 };

    const estadoFilter =
        estado === 'TOD'
        ? {}
        : estado === 'EST'
        ? { terminado : false }
        : estado === 'ET'
        ? { terminado : true }
        : { };

    const registroFilter =
        registro === 'TOD'
        ? {}
        : registro === 'REGI'
        ? { libNum: {$gt : 0} }
        : registro === 'NREGI'
        ? { libNum: {$eq : 0} }
        : registro === 'PROT'
        ? { asiNum: {$gt : 0} }
        : registro === 'NPROT'
        ? { asiNum: {$eq : 0} }
        : { };

    const existeIns =
          { "id_instru": { "$exists": true } }



          
          
          
          
          const invoices = await this.orderModel.find({
            ...fechasFilter,
            ...configuracionFilter,
            ...customerFilter,
            ...parteFilter,
            ...instruFilter,
            ...productFilter,
            ...usuarioFilter,
            ...obserFilter,
            ...estadoFilter,
            ...registroFilter,
            ...existeIns
          })
          .populate('id_client', 'nameCus')
          .populate('id_instru', 'name')
          .populate('id_parte', 'name')
          .populate('id_config', 'name')
          .populate('user', 'name')
          .sort(sortOrder)
          return {invoices};
          
          
          
          // const invoices = await this.orderModel.find()
          //   .populate('id_client', 'nameCus')
          //   .populate('id_instru', 'name')
          //   .populate('id_parte', 'name')
          //   .populate('id_config', 'name')
          //   .populate('user', 'name')

  }



  // async findAllDil() {

async findAllDil(filters: {
  order?: string;
  fech11?: string;
  fech22?: string;
  configuracion?: string;
  usuario?: string;
  customer?: string;
  instru?: string;
  parte?: string;
  product?: string;
  estado?: string;
  registro?: string;
  obser?: string;
}) {
type SortOrder = 1 | -1 | 'asc' | 'desc' | 'ascending' | 'descending';

const {
  order,
  fech11,
  fech22,
  configuracion,
  usuario,
  customer,
  instru,
  parte,
  product,
  estado,
  registro,
  obser,
} = filters;

    const fech1 = fech11 ? new Date(fech11) : "" ;
    const fech2 = fech22 ? new Date(fech22) : "";


    const fechasFilter =
        !fech1 && !fech2 ? {}
      : !fech1 && fech2 ? {
                    remDat: {
                      $lte: fech2,
                    },
                  }
      : fech1 && !fech2 ? {
                    remDat: {
                      $gte: fech1,
                    },
                  }
      :                   {
                    remDat: {
                      $gte: fech1,
                      $lte: fech2,
                    },
                  };

    const parteFilter =
    parte && parte !== 'all'
        ? {
          id_parte: parte
          }
        : {};

    const instruFilter =
    instru && instru !== 'all'
        ? {
          id_instru: instru
          }
        : {};

    const productFilter =
    product && product !== 'all'
        ? {
          id_product: product
          }
        : {};


    const customerFilter =
    customer && customer !== 'all'
        ? {
          id_client: customer
          }
        : {};
    const configuracionFilter =
      configuracion && configuracion !== 'all'
        ? {
          id_config: configuracion
          }
        : {};
    const usuarioFilter =
      usuario && usuario !== 'all'
        ? {
          user: usuario
          }
        : {};

    const obserFilter =
      obser && obser !== 'all'
        ? {
        $or: [
          // { $text: { $search: obser } },
          { 'notes': { $regex: obser, $options: 'i' } },
          { 'orderItems.observ': { $regex: obser, $options: 'i' } }
        ]
              }
        : {};

    // const sortOrder =
    //     order === 'newest'
    //     ? { createdAt: -1 }
    //     : { createdAt: 1 };

    const sortOrder: { [key: string]: SortOrder } =
      order === 'newest'
        ? { createdAt: -1 }
        : { createdAt: 1 };

    const estadoFilter =
        estado === 'TOD'
        ? {}
        : estado === 'EST'
        ? { terminado : false }
        : estado === 'ET'
        ? { terminado : true }
        : { };

    const registroFilter =
        registro === 'TOD'
        ? {}
        : registro === 'REGI'
        ? { libNum: {$gt : 0} }
        : registro === 'NREGI'
        ? { libNum: {$eq : 0} }
        : registro === 'PROT'
        ? { asiNum: {$gt : 0} }
        : registro === 'NPROT'
        ? { asiNum: {$eq : 0} }
        : { };

    const existeIns =
          { "id_instru": { "$exists": true } }



          
          




///////////
    const invoices = await this.orderModel.aggregate([
      { $unwind: '$orderItems' },
      {
        $match: {
          $and: [
            configuracionFilter,
            customerFilter,
            parteFilter,
            instruFilter,
            productFilter,
            usuarioFilter,
            registroFilter,
            obserFilter,
            estadoFilter,
            existeIns,
            fechasFilter,
            ],
        },
      },

        {
          $addFields: {
            id_instru: { $toObjectId: '$id_instru' } // solo si viene como string
          }
        },
      {
        $lookup: {
          from: 'instrumentos', // nombre de la colección (atención a las minúsculas/plural)
          localField: 'id_instru',
          foreignField: '_id',
          as: 'instruDetails',
        },
      },
      {
          $unwind: {
            path: '$instruDetails',
            preserveNullAndEmptyArrays: true,
          },
        },

        {
          $addFields: {
            instruName: '$instruDetails.name',
          },
        },
        {
          $unset: 'instruDetails',
        },
        {
          $addFields: {
            id_client: { $toObjectId: '$id_client' } // solo si viene como string
          }
        },
        {
        $lookup: {
          from: 'customers', // nombre de la colección (atención a las minúsculas/plural)
          localField: 'id_client',
          foreignField: '_id',
          as: 'custoDetails',
        },
      },
      {
          $unwind: {
            path: '$custoDetails',
            preserveNullAndEmptyArrays: true,
          },
        },

        {
          $addFields: {
            customName: '$custoDetails.nameCus',
          },
        },
        {
          $unset: 'custoDetails',
        },
      {
        $addFields: {
          id_parte: { $toObjectId: '$id_parte' } // solo si viene como string
        }
      },
      {
        $lookup: {
          from: 'partes', // nombre de la colección (atención a las minúsculas/plural)
          localField: 'id_parte',
          foreignField: '_id',
          as: 'parteDetails',
        },
      },
      {
          $unwind: {
            path: '$parteDetails',
            preserveNullAndEmptyArrays: true,
          },
        },

        {
          $addFields: {
            parteName: '$parteDetails.name',
          },
        },
        {
          $unset: 'parteDetails',
        },
      {
        $addFields: {
          id_config: { $toObjectId: '$id_config' } // solo si viene como string
        }
      },
      {
        $lookup: {
          from: 'configurations', // nombre de la colección (atención a las minúsculas/plural)
          localField: 'id_config',
          foreignField: '_id',
          as: 'configDetails',
        },
      },
      {
          $unwind: {
            path: '$configDetails',
            preserveNullAndEmptyArrays: true,
          },
        },

        {
          $addFields: {
            configName: '$configDetails.name',
          },
        },
        {
          $unset: 'configDetails',
        },
      {
        $addFields: {
          user: { $toObjectId: '$user' } // solo si viene como string
        }
      },

      {
        $lookup: {
          from: 'users', // nombre de la colección (atención a las minúsculas/plural)
          localField: 'user',
          foreignField: '_id',
          as: 'userDetails',
        },
      },
      {
          $unwind: {
            path: '$userDetails',
            preserveNullAndEmptyArrays: true,
          },
        },

        {
          $addFields: {
            userName: '$userDetails.name',
          },
        },
        {
          $unset: 'userDetails',
        },


      ]);

    return {
      invoices
    };

//////ffffffffffffffffffffff
///////////



  }


  async findOne(term: string) {
    let order: Order;
    
    if ( isValidObjectId( term ) ) {
      console.log(term)
      console.log("term")
      order = await this.orderModel.findById( term )
      .populate('id_client', 'nameCus codCus cuit coniva domcomer')
      .populate('codCom', 'nameCom codCom noDisc toDisc itDisc')
      .populate('supplier', 'name codSup cuit coniva domcomer')
      .populate('id_parte', 'name codPar')
      .populate('id_instru', 'name codIns')
      .populate('id_config' )
      .populate('id_config2', 'name codCon cuit coniva domcomer')
      .populate('user', 'name')
      .lean();
    }
    
    console.log("paso term")
    
    if ( !order ) 
      throw new NotFoundException(`Invoice with id, name or no "${ term }" not found`);
    
    console.log("return paso term")

    return order;

  }

  update(id: number, updateInvoiceDto: UpdateInvoiceDto) {
    return `This action updates a #${id} invoice`;
  }

  async updateVal(id: string, createInvoiceDto: any) {
    const instrumentoB = await this.findOne( id );
    
    try {
      // await instrumentoB.save(createInvoiceDto.body);

    // Object.assign(instrumentoB, createInvoiceDto);  // ✅ copia los cambios
    // const updated = await instrumentoB.save();  

    const updated = await this.orderModel.findByIdAndUpdate(
      id,
      { $set: createInvoiceDto },
      { new: true } // devuelve el documento actualizado
    )

    return { updated };
      
    } catch (error) {
      this.handleExceptions( error );
    }
  }



  async remove(id: string) {
    if ( !isValidObjectId( id ) ) {
      throw new BadRequestException(`id "${ id }" not Valid`);
    }
    
    const { deletedCount } = await this.orderModel.deleteOne({ _id: id });
    if ( deletedCount === 0 )
      throw new BadRequestException(`Entrada with id "${ id }" not found`);

    return;
  }


  
    private handleExceptions( error: any ) {
      console.log(error);
      if ( error.code === 11000 ) {
        throw new BadRequestException(`Order exists in db ${ JSON.stringify( error.keyValue ) }`);
      }
      console.log(error);
      throw new InternalServerErrorException(`Can't create Order - Check server logs`);
    }
  
  
}
