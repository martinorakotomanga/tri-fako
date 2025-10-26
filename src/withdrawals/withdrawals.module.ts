import { Module } from '@nestjs/common';
import { WithdrawalsController } from './controller/withdrawals.controller';
import { WithdrawalsService } from './service/withdrawals.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Withdrawal } from './withdrawal.entity';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [UsersModule, TypeOrmModule.forFeature([Withdrawal])],
  controllers: [WithdrawalsController],
  providers: [WithdrawalsService],
})
export class WithdrawalsModule {}
