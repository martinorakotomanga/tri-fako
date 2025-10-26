import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../users/user.entity';

@Entity()
export class Trash {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  amount: number;

  @Column()
  categorie: string;

  @Column()
  weight: number;

  @Column()
  place: string;

  @CreateDateColumn({ type: 'date' })
  createdAt: string;

  @ManyToOne(() => User, (User) => User.trashes)
  user: User;
}
