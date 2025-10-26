import { TrashesTestData } from './trashes-test-data';
export const mockTrashesRepository = {
  create: jest.fn(() => 'trash'),
  save: jest.fn(() => 'trash'),
  findOneBy: jest.fn(findOneByMock),
  findBy: jest.fn(() => ['trash']),
  update: jest.fn(() => 'trash'),
  remove: jest.fn(() => 'trash'),
};

function findOneByMock({ id }) {
  return id === TrashesTestData.notFoundID ? '' : 'trash';
}
