import { Test, TestingModule } from '@nestjs/testing';
import { WithdrawalsController } from './withdrawals.controller';
import { UsersService } from '../../users/service/users.service';
import { WithdrawalsService } from '../service/withdrawals.service';
import { mockUsersService } from '../../users/test-data/mock-user-service';
import { mockWithdrawalsService } from '../test-data/mock-withdrawal-service';
import { WithdrawalsTestData } from '../test-data/withdrawals-test-data';
import { UsersTestData } from '../../users/test-data/users-test-data';

describe('WithdrawalsController', () => {
  let controller: WithdrawalsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WithdrawalsController],
      providers: [
        UsersService,
        WithdrawalsService,
        {
          provide: UsersService,
          useValue: mockUsersService,
        },
        {
          provide: WithdrawalsService,
          useValue: mockWithdrawalsService,
        },
      ],
    }).compile();

    controller = module.get<WithdrawalsController>(WithdrawalsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('create', async () => {
    const expected = mockWithdrawalsService.create();

    const userId = UsersTestData.existedID;
    const result = await controller.create(userId, WithdrawalsTestData.create);

    expect(mockUsersService.findById).toHaveBeenCalled();
    expect(mockWithdrawalsService.create).toHaveBeenCalled();
    expect(result.data).toBe(expected);
  });

  it('findById', async () => {
    const expected = mockWithdrawalsService.findById();

    const id = WithdrawalsTestData.existedID;
    const result = await controller.findById(id);

    expect(result.data).toBe(expected);
  });

  it('findByUserId', async () => {
    const expected = mockWithdrawalsService.findByUserId();

    const userId = UsersTestData.existedID;
    const received = await controller.findByUserId(userId);

    expect(received.data).toEqual(expected);
  });

  it('update', async () => {
    const expected = mockWithdrawalsService.update();

    const id = UsersTestData.existedID;
    const received = await controller.update(id, WithdrawalsTestData.update);

    expect(received.data).toBe(expected);
  });

  it('delete', async () => {
    const expected = mockWithdrawalsService.delete();

    const id = UsersTestData.existedID;
    const received = await controller.delete(id);

    expect(received.data).toBe(expected);
  });
});
