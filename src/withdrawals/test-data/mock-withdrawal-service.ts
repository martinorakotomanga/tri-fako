export const mockWithdrawalsService = {
  create: jest.fn(() => 'withdrawal'),
  findAll: jest.fn(() => ['withdrawal']),
  findById: jest.fn(() => 'withdrawal'),
  findByUserId: jest.fn(() => ['withdrawal']),
  update: jest.fn(() => 'withdrawal'),
  delete: jest.fn(() => 'withdrawal'),
};
