import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { User } from '../user.entity';
import { Withdrawal } from '../../withdrawals/withdrawal.entity';

export class UsersTestData {
  static readonly notFoundID = 0;
  static readonly existedID = 1;

  static get create(): CreateUserDto {
    return {
      name: 'rakoto',
      mail: 'rakoto@gmail.com',
      password: '********',
    };
  }

  static get update(): UpdateUserDto {
    return {
      name: 'rakoto1',
      mail: 'rakoto1@gmail.com',
    };
  }

  static get anUser(): User {
    return {
      id: 1,
      ...UsersTestData.create,
      gain: 0,
      withdrawals: [new Withdrawal()],
    } as User;
  }

  static get USERS() {
    return [UsersTestData.anUser];
  }
}
