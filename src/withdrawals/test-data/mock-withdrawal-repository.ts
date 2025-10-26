import { WithdrawalsTestData } from './withdrawals-test-data';

export const mockWithdrawalsRepository = {
  create: jest.fn(() => 'instance withdrawal'),
  save: jest.fn(() => 'withdrawal'),
  find: jest.fn(() => ['withdrawal']),
  findBy: jest.fn(() => ['withdrawal']),
  findOneBy: jest.fn(findOneByMockImp),
  update: jest.fn(() => 'withdrawal'),
  remove: jest.fn(() => 'withdrawal'),
};

function findOneByMockImp({ id }) {
  return id == WithdrawalsTestData.notFoundID ? '' : 'withdrawal';
}
