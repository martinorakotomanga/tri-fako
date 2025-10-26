import { Trash } from './trash.entity';

export class TrashesRespond {
  static created(userId: number, data: Trash) {
    return {
      message: `The trash history of user #id:${userId} has added successfully.`,
      data,
    };
  }

  static foundById(data: Trash) {
    return {
      message: `The history of trash #id:${data.id} has found successfully.`,
      data,
    };
  }

  static foundByUserId(userId: number, data: Trash[]) {
    return {
      message: `All trash history of user #id${userId} has founded successfully.`,
      data,
    };
  }

  static foundByMonthYear(month: number, year: number, data: Trash[]) {
    return {
      message: `All trash history in: ${month} of ${year} has found successfully`,
      data,
    };
  }

  static updated(data: Trash) {
    return {
      message: `The history of trash #id:${data.id} has updated successfully.`,
      data,
    };
  }

  static deleted(id: number, data: Trash) {
    return {
      message: `The history of trash #id:${id} has deleted successfully.`,
      data,
    };
  }
}
