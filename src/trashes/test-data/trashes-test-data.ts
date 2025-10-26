import { CreateTrashDto } from '../dto/create-trash.tdo';
import { UpdateTrashDto } from '../dto/update.trash.tdo';

export class TrashesTestData {
  static readonly notFoundID = 0;
  static readonly existedID = 1;

  static get create(): CreateTrashDto {
    return {
      amount: 100,
      categorie: 'plastique',
      weight: 2,
      place: 'anosy',
    };
  }

  static get update(): UpdateTrashDto {
    return {
      amount: 100,
      categorie: 'papier',
      weight: 3,
      place: 'anosy',
    };
  }
}
