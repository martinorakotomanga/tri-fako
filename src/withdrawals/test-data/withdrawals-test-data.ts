import { CreateWithdrawalDto } from '../dto/create-withdrawal.dto';
import { UpdateWithdrawalDto } from '../dto/update-withdrawal.dto';
import { Withdrawal } from '../withdrawal.entity';
import { User } from '../../users/user.entity';

export class WithdrawalsTestData {
  static readonly notFoundID = 0;
  static readonly existedID = 1;

  static get create(): CreateWithdrawalDto {
    return {
      amount: 10,
      account: 'airtel money',
    };
  }

  static get update(): UpdateWithdrawalDto {
    return {
      amount: 10,
      account: 'mvola',
    };
  }

  static get aWithdrawal(): Withdrawal {
    return {
      id: 1,
      ...WithdrawalsTestData.create,
      user: new User(),
    };
  }
}
