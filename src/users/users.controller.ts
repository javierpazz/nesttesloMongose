import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('admin')
  create(@Body() createUserDto: any) {
    console.log(createUserDto)
    return this.usersService.create(createUserDto);
  }

  @Get('admin')
  findAllAdm( @Query() paginationDto: PaginationDto ) {
    return this.usersService.findAllAdm( paginationDto );
  }


  @Get('admin/:id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Patch('admin')
  update(@Body() updateUserDto: any) {
    console.log(updateUserDto)
    return this.usersService.update(updateUserDto);
  }

  @Delete('admin/:id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }
}
