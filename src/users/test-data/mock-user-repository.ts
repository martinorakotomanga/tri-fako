import { UsersTestData } from './users-test-data';

export const mockUsersRepository = {
  save: jest.fn(() => 'user'),
  find: jest.fn(() => ['user']),
  findOneBy: jest.fn(findOneByMockImp),
  update: jest.fn(() => 'user'),
  remove: jest.fn(() => 'user'),
};

function findOneByMockImp({ id }) {
  return id === UsersTestData.notFoundID ? '' : 'user';
}
