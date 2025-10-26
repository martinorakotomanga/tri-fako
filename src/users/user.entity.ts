import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Withdrawal } from '../withdrawals/withdrawal.entity';
import { Trash } from '../trashes/trash.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  mail: string;

  @Column()
  password: string;

  @Column({ default: 0 })
  gain: number;

  @OneToMany(() => Withdrawal, (withdrawal) => withdrawal.user, {
    onDelete: 'CASCADE',
  })
  withdrawals: Withdrawal[];

  @OneToMany(() => Trash, (Trash) => Trash.user)
  trashes: Trash[];
}
