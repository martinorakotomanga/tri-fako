import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from '../service/users.service';
import { UsersTestData } from '../test-data/users-test-data';
import { mockUsersService } from '../test-data/mock-user-service';

describe('UsersController', () => {
  let controller: UsersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        {
          provide: UsersService,
          useValue: mockUsersService,
        },
      ],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('findAll', async () => {
    const expected = mockUsersService.findAll();

    const result = await controller.findAll();

    expect(result.data).toEqual(expected);
  });

  it('findById', async () => {
    const expected = mockUsersService.findById();

    const id = UsersTestData.existedID;
    const result = await controller.findById(id);

    expect(result.data).toEqual(expected);
  });

  it('create', async () => {
    const expected = mockUsersService.create();

    const result = await controller.create(UsersTestData.create);

    expect(result.data).toEqual(expected);
  });

  it('update', async () => {
    const expected = mockUsersService.update();

    const { id, ...data } = UsersTestData.anUser;
    const result = await controller.update(id, data);

    expect(result.data).toEqual(expected);
  });

  it('remove', async () => {
    const expected = mockUsersService.remove();

    const id = UsersTestData.existedID;
    const result = await controller.remove(id);

    expect(result.data).toEqual(expected);
  });
});
