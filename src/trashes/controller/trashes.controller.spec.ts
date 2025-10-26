import { UsersService } from './../../users/service/users.service';
import { Test, TestingModule } from '@nestjs/testing';
import { TrashesController } from './trashes.controller';
import { TrashesService } from '../service/trashes.service';
import { mockTrashesService } from '../test-data/mock-trashes-service';
import { mockUsersService } from '../../users/test-data/mock-user-service';
import { UsersTestData } from '../../users/test-data/users-test-data';
import { TrashesTestData } from '../test-data/trashes-test-data';

describe('TrashesController', () => {
  let controller: TrashesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TrashesController],
      providers: [
        {
          provide: UsersService,
          useValue: mockUsersService,
        },
        {
          provide: TrashesService,
          useValue: mockTrashesService,
        },
      ],
    }).compile();

    controller = module.get<TrashesController>(TrashesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('create', async () => {
    const expected = mockTrashesService.create();

    const result = await controller.create(
      UsersTestData.existedID,
      TrashesTestData.create,
    );

    expect(result.data).toEqual(expected);
  });

  it('findById', async () => {
    const id = TrashesTestData.existedID;
    const expected = mockTrashesService.findById();

    const result = await controller.findById(id);

    expect(result.data).toEqual(expected);
  });

  it('findByMonthYear', async () => {
    const expected = mockTrashesService.findByMonthYear();

    const month = 5;
    const year = 2026;
    const result = await controller.findByMonthYear(month, year);

    expect(result.data).toEqual(expected);
  });

  it('update', async () => {
    const expected = mockTrashesService.update();

    const result = await controller.update(
      TrashesTestData.existedID,
      TrashesTestData.update,
    );

    expect(result.data).toEqual(expected);
  });

  it('delete', async () => {
    const expected = mockTrashesService.delete();

    const result = await controller.delete(TrashesTestData.existedID);

    expect(result.data).toEqual(expected);
  });

  console.log('hello');
});
