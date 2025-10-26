import { Categorie } from '../types/categorie';

export class UpdateTrashDto {
  amount: number;
  categorie: Categorie;
  weight: number;
  place: string;
}
