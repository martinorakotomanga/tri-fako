import { Test, TestingModule } from '@nestjs/testing';
import { TrashesService } from './trashes.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Trash } from '../trash.entity';
import { mockTrashesRepository } from '../test-data/mock-trashes-repository';
import { TrashesTestData } from '../test-data/trashes-test-data';
import { UsersTestData } from '../../users/test-data/users-test-data';
import { NotFoundException } from '@nestjs/common';

describe('TrashesService', () => {
  let service: TrashesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TrashesService,
        {
          provide: getRepositoryToken(Trash),
          useValue: mockTrashesRepository,
        },
      ],
    }).compile();

    service = module.get<TrashesService>(TrashesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('create', () => {
    const expected = mockTrashesRepository.save();

    const result = service.create(UsersTestData.anUser, TrashesTestData.create);

    expect(result).toEqual(expected);
  });

  it('findById', async () => {
    const id = TrashesTestData.existedID;
    const expected = mockTrashesRepository.findOneBy({ id });

    const result = await service.findById(id);

    expect(result).toMatch(expected);
  });

  it('findById (not existed ID)', async () => {
    const id = TrashesTestData.notFoundID;

    const asyncResult = service.findById(id);

    await expect(asyncResult).rejects.toThrow(NotFoundException);
  });

  it('findByUserId', async () => {
    const expected = mockTrashesRepository.findBy();

    const result = await service.findByUserId(UsersTestData.existedID);

    expect(result).toEqual(expected);
  });

  it('findByMonthYear', async () => {
    const expected = mockTrashesRepository.findBy();

    const month = 5;
    const year = 2025;
    const result = await service.findByMonthYear(month, year);

    expect(result).toEqual(expected);
  });

  it('update', async () => {
    const expected = mockTrashesRepository.update();

    const result = await service.update(
      TrashesTestData.existedID,
      TrashesTestData.update,
    );

    expect(result).toEqual(expected);
  });

  it('update (not existed ID)', async () => {
    const asyncResult = service.update(
      TrashesTestData.notFoundID,
      TrashesTestData.update,
    );

    await expect(asyncResult).rejects.toThrow(NotFoundException);
  });

  it('delete', async () => {
    const expected = mockTrashesRepository.remove();

    const result = await service.delete(TrashesTestData.existedID);

    expect(result).toBe(expected);
  });

  it('delete (not existed ID)', async () => {
    const id = TrashesTestData.notFoundID;

    const asyncResult = service.delete(id);

    await expect(asyncResult).rejects.toThrow(NotFoundException);
  });
});
