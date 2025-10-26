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
import { CreateWithdrawalDto } from '../dto/create-withdrawal.dto';
import { UsersService } from '../../users/service/users.service';
import { WithdrawalsService } from '../service/withdrawals.service';
import { UpdateWithdrawalDto } from '../dto/update-withdrawal.dto';
import { WithdrawalsRespond } from '../withdrawals-respond';

@Controller('withdrawals')
export class WithdrawalsController {
  constructor(
    private readonly withdrawalsService: WithdrawalsService,
    private readonly usersService: UsersService,
  ) {}

  @Post()
  async create(
    @Body('userId') userId: number,
    @Body() data: CreateWithdrawalDto,
  ) {
    const user = await this.usersService.findById(userId);
    const withdrawal = await this.withdrawalsService.create(user, data);
    return WithdrawalsRespond.created(userId, withdrawal);
  }

  @HttpCode(HttpStatus.FOUND)
  @Get(':id')
  async findById(@Param('id') id: number) {
    const withdrawal = await this.withdrawalsService.findById(id);
    return WithdrawalsRespond.foundById(withdrawal);
  }

  @Get()
  async findByUserId(@Query('userId') userId: number) {
    const withdrawals = await this.withdrawalsService.findByUserId(userId);
    return WithdrawalsRespond.foundByUserId(userId, withdrawals);
  }

  @Put(':id')
  async update(@Param('id') id: number, @Body() newData: UpdateWithdrawalDto) {
    const withdrawal = await this.withdrawalsService.update(id, newData);
    return WithdrawalsRespond.updated(withdrawal);
  }

  @Delete(':id')
  async delete(@Param('id') id: number) {
    const withdrawal = await this.withdrawalsService.delete(id);
    return WithdrawalsRespond.deleted(id, withdrawal);
  }
}
