import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from '../user.entity';
import { NotFoundException } from '@nestjs/common';
import { mockUsersRepository } from '../test-data/mock-user-repository';
import { UsersTestData } from '../test-data/users-test-data';

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: mockUsersRepository,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('create', () => {
    const expected = mockUsersRepository.save();

    const result = service.create(UsersTestData.create);

    expect(result).toEqual(expected);
  });

  it('findAll', () => {
    const expected = mockUsersRepository.find();

    const result = service.findAll();

    expect(result).toEqual(expected);
  });

  describe('findById', () => {
    it('findById', async () => {
      const id = UsersTestData.existedID;
      const expected = mockUsersRepository.findOneBy({ id });

      const result = await service.findById(id);

      expect(result).toEqual(expected);
    });

    it('not found', async () => {
      const id = UsersTestData.notFoundID;

      const result = service.findById(id);

      await expect(result).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('update', async () => {
      const expected = mockUsersRepository.save();

      const id = UsersTestData.existedID;
      const result = service.update(id, UsersTestData.update);

      await expect(result).resolves.toEqual(expected);
    });

    it('not existed ID', async () => {
      const id = UsersTestData.notFoundID;

      const result = service.update(id, UsersTestData.update);

      await expect(result).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('remove', async () => {
      const expected = mockUsersRepository.remove();

      const id = UsersTestData.existedID;
      const result = service.remove(id);

      await expect(result).resolves.toEqual(expected);
    });

    it('not existed ID', async () => {
      const id = UsersTestData.notFoundID;

      const result = service.remove(id);

      await expect(result).rejects.toThrow(NotFoundException);
    });
  });
});
