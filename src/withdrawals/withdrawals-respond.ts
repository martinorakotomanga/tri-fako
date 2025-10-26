import { Withdrawal } from './withdrawal.entity';

export class WithdrawalsRespond {
  static created(userId: number, data: Withdrawal) {
    return {
      message: `Withdrawal history of user #id:${userId} has added successfully.`,
      data,
    };
  }

  static foundById(data: Withdrawal) {
    return {
      message: `The history of withdrawal #id:${data.id} has found successfully.`,
      data,
    };
  }

  static foundByUserId(userId: number, data: Withdrawal[]) {
    return {
      message: `All withdrawal history of user #id:${userId} have found successfully.`,
      data,
    };
  }

  static updated(data: Withdrawal) {
    return {
      message: `The history of #id${data.id} withdrawal has updated successfully.`,
      data,
    };
  }

  static deleted(id: number, data: Withdrawal) {
    return {
      message: `The history of #id${id} withdrawal has removed successfully.`,
      data,
    };
  }
}
