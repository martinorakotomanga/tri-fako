export const mockUsersService = {
  create: jest.fn(() => 'user'),
  findAll: jest.fn(() => ['user']),
  findById: jest.fn(() => 'user'),
  update: jest.fn(() => 'user'),
  remove: jest.fn(() => 'user'),
};
