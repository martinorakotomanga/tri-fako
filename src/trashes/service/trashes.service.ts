import { Injectable, NotFoundException } from '@nestjs/common';
import { Like, Repository } from 'typeorm';
import { Trash } from '../trash.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateTrashDto } from '../dto/create-trash.tdo';
import { User } from '../../users/user.entity';
import { UpdateTrashDto } from '../dto/update.trash.tdo';

@Injectable()
export class TrashesService {
  constructor(
    @InjectRepository(Trash) private trashesRepository: Repository<Trash>,
  ) {}

  create(user: User, newData: CreateTrashDto) {
    const newTrash = this.createNewInstance(user, newData);
    return this.trashesRepository.save(newTrash);
  }

  private createNewInstance(user: User, dto: CreateTrashDto) {
    return this.trashesRepository.create({ user, ...dto });
  }

  async findById(id: number) {
    const trash = await this.trashesRepository.findOneBy({ id });

    if (!trash) {
      const msg = `Not found a trash history identify by this #id:${id}`;
      throw new NotFoundException(msg);
    }

    return trash;
  }

  async findByUserId(userId: number) {
    return this.trashesRepository.findBy({ user: { id: userId } });
  }

  async findByMonthYear(month: number, year: number) {
    const options = {
      createdAt: Like(`%${year}-${month}%`),
    };
    return this.trashesRepository.findBy(options);
  }

  async update(id: number, newData: UpdateTrashDto) {
    await this.trashesRepository.update({ id }, newData);
    return this.findById(id);
  }

  async delete(id: number) {
    const trash = await this.findById(id);
    return this.trashesRepository.remove(trash);
  }
}
