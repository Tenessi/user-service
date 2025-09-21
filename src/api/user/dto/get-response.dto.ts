import { UserDto } from 'src/shared/dto/user.dto';

export class GetUsersResponseDto {
  success: true;
  result: {
    users: UserDto[];
  };
}
