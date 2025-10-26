import { Account } from '../types/account';

export class UpdateWithdrawalDto {
  amount: number;
  account: Account;
}
