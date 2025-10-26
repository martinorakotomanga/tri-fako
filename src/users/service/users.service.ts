import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private usersRepository: Repository<User>,
  ) {}

  create(userDto: CreateUserDto): Promise<User> {
    return this.usersRepository.save(userDto);
  }

  findAll() {
    return this.usersRepository.find();
  }

  async findById(id: number) {
    const user = await this.usersRepository.findOneBy({ id });

    if (!user) {
      const msg = `No user identified by this #id:${id}`;
      throw new NotFoundException(msg);
    }

    return user;
  }

  async update(id: number, newData: UpdateUserDto) {
    await this.usersRepository.update({ id }, newData);
    return await this.findById(id);
  }

  async remove(id: number) {
    const user = await this.findById(id);
    return this.usersRepository.remove(user);
  }
}
