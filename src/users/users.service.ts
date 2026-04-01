import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './create-user.dto';

@Injectable()
export class UsersService {
  private users: { id: number; name: string; bio: string }[] = [
    { id: 1, name: 'Ivan', bio: 'Some info' },
    { id: 2, name: 'Peter', bio: 'Some info' },
    { id: 3, name: 'Roman', bio: 'Some info' },
  ];
  getAllUsers(): { id: number; name: string }[] {
    return this.users;
  }

  getUserById(id: number): { id: number; name: string } {
    const user = this.users.find((user) => user.id === id);
    if (!user) {
      throw new NotFoundException('Пользователь не найден!');
    }
    return user;
  }

  createUser(body: CreateUserDto) {
    const newUser = {
      id: this.users.length + 1,
      name: body.name,
      bio: body.bio,
    };
    if (!body.name) {
      throw new NotFoundException('Пользователь не найден!');
    }
    this.users.push(newUser);
    return newUser;
  }
}
