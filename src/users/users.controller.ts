import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { CreateUserDto } from './create-user.dto';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  getAllUsers(): { id: number; name: string }[] {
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
  getOneUser(@Param('id') id: string): { id: number; name: string } {
    return this.usersService.getUserById(Number(id));
  }

  @Post()
  create(@Body() body: CreateUserDto): { id: number; name: string } {
    return this.usersService.createUser(body);
  }
}
