import { User } from './user.entity';

export class UserRespond {
  static created(data: User) {
    return { message: `The user ${data.name} has added successfully.`, data };
  }

  static foundAll(data: User[]) {
    return { message: 'All users data has gotten successfully.', data };
  }

  static foundById(data: User) {
    return {
      message: `The user with id:${data.id} has found successfully.`,
      data,
    };
  }

  static updated(data: User) {
    return {
      message: `The data of user with #id:${data.id} has updated successfully.`,
      data,
    };
  }

  static removed(id: number, data: User) {
    return {
      message: `The user with #id:${id} has removed successfully.`,
      data,
    };
  }
}
