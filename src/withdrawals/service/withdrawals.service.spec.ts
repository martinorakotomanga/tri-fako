import { Test, TestingModule } from '@nestjs/testing';
import { WithdrawalsService } from './withdrawals.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { mockWithdrawalsRepository } from '../test-data/mock-withdrawal-repository';
import { WithdrawalsTestData } from '../test-data/withdrawals-test-data';
import { UsersTestData } from '../../users/test-data/users-test-data';
import { Withdrawal } from '../withdrawal.entity';
import { NotFoundException } from '@nestjs/common';

describe('WithdrawalsService', () => {
  let service: WithdrawalsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        WithdrawalsService,
        {
          provide: getRepositoryToken(Withdrawal),
          useValue: mockWithdrawalsRepository,
        },
      ],
    }).compile();

    service = module.get<WithdrawalsService>(WithdrawalsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('create', () => {
    const expected = mockWithdrawalsRepository.save();

    const result = service.create(
      UsersTestData.anUser,
      WithdrawalsTestData.create,
    );

    expect(result).toEqual(expected);
  });

  it('findById', async () => {
    const id = WithdrawalsTestData.existedID;
    const expected = mockWithdrawalsRepository.findOneBy({ id });

    const result = await service.findById(id);

    expect(result).toEqual(expected);
  });

  it('findById (not existed ID)', async () => {
    const id = WithdrawalsTestData.notFoundID;

    const asyncResult = service.findById(id);

    await expect(asyncResult).rejects.toThrow(NotFoundException);
  });

  it('findByUserId', () => {
    const expected = mockWithdrawalsRepository.findBy();

    const id = UsersTestData.existedID;
    const result = service.findByUserId(id);

    expect(result).toEqual(expected);
  });

  it('update', async () => {
    const expected = mockWithdrawalsRepository.update();

    const id = WithdrawalsTestData.existedID;
    const result = await service.update(id, WithdrawalsTestData.update);

    expect(result).toBe(expected);
  });

  it('update (not existed ID)', async () => {
    const id = WithdrawalsTestData.notFoundID;
    const asyncResult = service.update(id, WithdrawalsTestData.update);

    await expect(asyncResult).rejects.toThrow(NotFoundException);
  });

  it('delete', async () => {
    const expected = mockWithdrawalsRepository.remove();

    const id = WithdrawalsTestData.existedID;
    const result = await service.delete(id);

    expect(result).toEqual(expected);
  });

  it('delete (not existed ID)', async () => {
    const id = WithdrawalsTestData.notFoundID;
    const asyncResult = service.delete(id);

    await expect(asyncResult).rejects.toThrow(NotFoundException);
  });
});
