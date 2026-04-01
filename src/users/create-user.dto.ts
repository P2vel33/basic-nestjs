import { IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString({ message: 'Поле имя должно быть строкой' })
  @MinLength(3, { message: 'Поле имя должно быть больше 3 символов' })
  name!: string;

  @IsString({ message: 'Поле биография должно быть строкой' })
  @MinLength(5, { message: 'Поле имя должно быть больше 5 символов' })
  bio!: string;
}
