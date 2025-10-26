import { Categorie } from '../types/categorie';

export class CreateTrashDto {
  amount: number;
  categorie: Categorie;
  weight: number;
  place: string;
}
