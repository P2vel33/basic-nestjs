import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './create-user.dto';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}
  getAllUsers() {
    return this.userRepository.find();
  }

  getUserById(id: number) {
    const user = this.userRepository.findOneBy({ id });
    if (!user) {
      throw new NotFoundException('Пользователь не найден!');
    }
    return user;
  }

  createUser(body: CreateUserDto) {
    const name = body.name;
    const bio = body.bio;
    const user = this.userRepository.create({ name, bio });
    return this.userRepository.save(user);
  }
}
