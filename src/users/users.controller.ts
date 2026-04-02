import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { Auth } from './auth.guard';
import { CreateUserDto } from './create-user.dto';
import { UsersService } from './users.service';

@Controller('users')
@UseGuards(Auth)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  getAllUsers() {
    return this.usersService.getAllUsers();
  }

  @Get('/search')
  getSearchUsers(
    @Query('name') name: string,
    @Query('age') age: number,
  ): string {
    return `User with NAME: ${name}, AGE: ${age}`;
  }
  @Get('/:id')
  getOneUser(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.getUserById(id);
  }

  @Post()
  create(@Body() body: CreateUserDto) {
    return this.usersService.createUser(body);
  }
}
