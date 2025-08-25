import { BadRequestException, Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import * as bcrypt from 'bcrypt';

import { User } from './entities/user.entity';
import { LoginUserDto, CreateUserDto } from './dto';
import { JwtPayload } from './interfaces/jwt-payload.interface';


@Injectable()
export class AuthService {

  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<User>,

    private readonly jwtService: JwtService,
  ) {}


  async create( createUserDto: CreateUserDto) {
    
    try {

      createUserDto.role = "client";
      const { password, ...userData } = createUserDto;
      
      // const user = this.userModel.create({
      //   ...userData,
      //   password: bcrypt.hashSync( password, 10 )
      // });
      const newUser = await this.userModel.create( 
        {
        ...userData,
        password: bcrypt.hashSync( password, 10 )
      }
       )
      // delete user.password;
      const { password: __, ...rest } = newUser;
      
      return {
        ...rest,
        token: this.getJwtToken({ id: rest._id as string })
      };
      // TODO: Retornar el JWT de acceso

    } catch (error) {
      this.handleDBErrors(error);
    }

  }
  async createAdm( createUserDto: CreateUserDto) {
    
    try {

      createUserDto.role = "user";
      const { password, ...userData } = createUserDto;
      
      // const user = this.userModel.create({
      //   ...userData,
      //   password: bcrypt.hashSync( password, 10 )
      // });
      const newUser = await this.userModel.create( 
        {
        ...userData,
        password: bcrypt.hashSync( password, 10 )
      }
       )
      // delete user.password;
      const { password: __, ...rest } = newUser;
      
      return {
        ...rest,
        token: this.getJwtToken({ id: rest._id as string })
      };
      // TODO: Retornar el JWT de acceso

    } catch (error) {
      this.handleDBErrors(error);
    }

  }

  async login( loginUserDto: LoginUserDto ) {

    const { password, email } = loginUserDto;
    // const user = await this.userModel.findOne({
    //   where: { email },
    //   select: { email: true, password: true, _id: true } //! OJO!
    // });

        // const user = await this.userModel.findOne({ email });
        const user = await this.userModel
          .findOne({ email })
          .select('+password');
        
        if ( !user ) 
          throw new UnauthorizedException('Credentials are not valid (email)');
        
        if ( !bcrypt.compareSync( password, user.password ) )
          throw new UnauthorizedException('Credentials are not valid (password)');

        if ( !user.isActive || user.role !== "client" ) {
          throw new UnauthorizedException('Credentials are not valid (NoClient)');
        }


        const {role, roles, name, _id, isAdmin, isActive} = user;
    return {
      // ...user,
            user: {_id,
                email,
                roles,
                role,
                isAdmin,
                isActive,
                name
             },
            token: this.getJwtToken({ id: user._id.toString() })
    };
  }

  async loginAdm( loginUserDto: LoginUserDto ) {

    const { password, email } = loginUserDto;
    // const user = await this.userModel.findOne({
    //   where: { email },
    //   select: { email: true, password: true, _id: true } //! OJO!
    // });

        // const user = await this.userModel.findOne({ email });

        const user = await this.userModel
          .findOne({ email })
          .select('+password');
        if ( !user ) 
          throw new UnauthorizedException('Credentials are not valid (email)');
        
        if ( !bcrypt.compareSync( password, user.password ) )
          throw new UnauthorizedException('Credentials are not valid (password)');

        if ( !user.isActive || user.role === "client" ) {
          throw new UnauthorizedException('Credentials are not valid (Client)');
        }

        const {role, roles, name, _id, isAdmin, isActive} = user;
    return {
      // ...user,
            user: {_id,
                email,
                roles,
                role,
                isAdmin,
                isActive,
                name
             },
            token: this.getJwtToken({ id: user._id.toString() })
    };
  }

  async checkAuthStatus( user: User ){


    const {role, roles, name, _id, email, isAdmin, isActive} = user;

    return {
      // ...user,
            user: {_id,
                email,
                roles,
                role,
                isAdmin,
                isActive,
                name
             },
      token: this.getJwtToken({ id: user._id as string})
    };

  }


  
  private getJwtToken( payload: JwtPayload ) {

    const token = this.jwtService.sign( payload );
    return token;

  }

  private handleDBErrors( error: any ): never {


    if ( error.code === '11000' ) 
      throw new BadRequestException( error.detail );

    console.log(error)

    throw new InternalServerErrorException('Please check server logs');

  }


}
