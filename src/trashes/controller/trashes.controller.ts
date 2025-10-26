import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { UsersService } from '../../users/service/users.service';
import { TrashesService } from '../service/trashes.service';
import { CreateTrashDto } from '../dto/create-trash.tdo';
import { TrashesRespond } from '../trashes-respond';
import { UpdateTrashDto } from '../dto/update.trash.tdo';

@Controller('trashes')
export class TrashesController {
  constructor(
    private usersService: UsersService,
    private trashesService: TrashesService,
  ) {}

  @Post()
  async create(@Body('userId') userId: number, @Body() data: CreateTrashDto) {
    const user = await this.usersService.findById(userId);
    const trash = await this.trashesService.create(user, data);
    return TrashesRespond.created(userId, trash);
  }

  @HttpCode(HttpStatus.FOUND)
  @Get(':id')
  async findById(@Param('id') id: number) {
    const trash = await this.trashesService.findById(id);
    return TrashesRespond.foundById(trash);
  }

  @Get()
  async findByUserId(@Query('userId') userId: number) {
    const trashes = await this.trashesService.findByUserId(userId);
    return TrashesRespond.foundByUserId(userId, trashes);
  }

  @Get()
  async findByMonthYear(
    @Query('month') month: number,
    @Query('year') year: number,
  ) {
    const trashes = await this.trashesService.findByMonthYear(month, year);
    return TrashesRespond.foundByMonthYear(month, year, trashes);
  }

  @Put(':id')
  async update(@Param('id') id: number, @Body() newData: UpdateTrashDto) {
    const trash = await this.trashesService.update(id, newData);
    return TrashesRespond.updated(trash);
  }

  @Delete(':id')
  async delete(@Param('id') id: number) {
    const trash = await this.trashesService.delete(id);
    return TrashesRespond.deleted(id, trash);
  }
}
