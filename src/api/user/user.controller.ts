import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { UserService } from './user.service';
import { User } from 'src/shared/entities/user.entity';

@Controller()
export class UserController {
  constructor(private readonly service: UserService) {}

  @Post('create')
  create(@Body() body: Partial<User>) {
    return this.service.create(body);
  }

  @Get('get')
  getAll(@Query() query: Partial<User>) {
    return this.service.get(undefined, query);
  }

  @Get('get/:id')
  getOne(@Param('id') id: string) {
    return this.service.get(+id);
  }

  @Patch('update/:id')
  update(@Param('id') id: string, @Body() body: Partial<User>) {
    return this.service.update(+id, body);
  }

  @Delete('delete')
  deleteAll() {
    return this.service.delete();
  }

  @Delete('delete/:id')
  deleteOne(@Param('id') id: string) {
    return this.service.delete(+id);
  }
}
