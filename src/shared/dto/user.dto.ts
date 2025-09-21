import { IsNotEmpty, IsNumber, IsString, Length } from 'class-validator';

export class UserDto {
  @IsNumber()
  id: number;

  @IsString()
  @IsNotEmpty({ message: 'name не должен быть пустым' })
  @Length(2, 50, { message: 'name должен быть от 2 до 50 символов' })
  full_name: string;

  @IsString()
  role: string;

  @IsNumber()
  efficiency: number;
}
