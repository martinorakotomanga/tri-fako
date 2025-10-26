import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateWithdrawalDto } from '../dto/create-withdrawal.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Withdrawal } from '../withdrawal.entity';
import { Repository } from 'typeorm';
import { User } from '../../users/user.entity';
import { UpdateWithdrawalDto } from '../dto/update-withdrawal.dto';

@Injectable()
export class WithdrawalsService {
  constructor(
    @InjectRepository(Withdrawal)
    private withdrawalsRepository: Repository<Withdrawal>,
  ) {}

  create(user: User, withdrawalDto: CreateWithdrawalDto): Promise<Withdrawal> {
    const newInstance = this.createNewInstance(withdrawalDto, user);
    return this.withdrawalsRepository.save(newInstance);
  }

  private createNewInstance(dto: CreateWithdrawalDto, user: User) {
    return {
      ...dto,
      user,
    };
  }

  async findById(id: number) {
    const withdrawal = await this.withdrawalsRepository.findOneBy({ id });

    if (!withdrawal) {
      const msg = `Not found a withdrawal history identify by this #id:${id}`;
      throw new NotFoundException(msg);
    }

    return withdrawal;
  }

  findByUserId(userId: number) {
    return this.withdrawalsRepository.findBy({ user: { id: userId } });
  }

  async update(id: number, newData: UpdateWithdrawalDto) {
    await this.withdrawalsRepository.update({ id }, newData);
    return this.findById(id);
  }

  async delete(id: number) {
    const withdrawal = await this.findById(id);
    return this.withdrawalsRepository.remove(withdrawal);
  }
}
