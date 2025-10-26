import { Account } from '../types/account';

export class CreateWithdrawalDto {
  amount: number;
  account: Account;
}
