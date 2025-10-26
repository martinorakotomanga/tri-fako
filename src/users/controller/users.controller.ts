import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { UsersService } from '../service/users.service';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { UserRespond } from '../users-respond';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Post()
  async create(@Body() data: CreateUserDto) {
    const user = await this.usersService.create(data);
    return UserRespond.created(user);
  }

  @Get()
  async findAll() {
    const users = await this.usersService.findAll();
    return UserRespond.foundAll(users);
  }

  @HttpCode(HttpStatus.FOUND)
  @Get(':id')
  async findById(@Param('id') id: number) {
    const user = await this.usersService.findById(id);
    return UserRespond.foundById(user);
  }

  @Put(':id')
  async update(@Param('id') id: number, @Body() newData: UpdateUserDto) {
    const user = await this.usersService.update(id, newData);
    return UserRespond.updated(user);
  }

  @Delete(':id')
  async remove(@Param('id') id: number) {
    const user = await this.usersService.remove(id);
    return UserRespond.removed(id, user);
  }
}
