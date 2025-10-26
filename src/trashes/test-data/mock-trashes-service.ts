export const mockTrashesService = {
  create: jest.fn(() => 'trash'),
  findById: jest.fn(() => 'trash'),
  findByUserId: jest.fn(() => ['trash']),
  findByMonthYear: jest.fn(() => ['trash']),
  update: jest.fn(() => 'trash'),
  delete: jest.fn(() => 'trash'),
};
