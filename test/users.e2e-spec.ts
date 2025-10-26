import { HttpStatus, INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { App } from 'supertest/types';
import request from 'supertest';
import TestAgent from 'supertest/lib/agent';
import { AppModule } from '../src/app.module';
import { Repository } from 'typeorm';
import { UsersTestData } from '../src/users/test-data/users-test-data';
import { User } from '../src/users/user.entity';
import { Withdrawal } from '../src/withdrawals/withdrawal.entity';
import { ResponseBody } from './types/response-body';
import { Trash } from '../src/trashes/trash.entity';

describe('UsersController (e2e)', () => {
  let app: INestApplication<App>;
  let requester: TestAgent;

  let withdrawalsRepository: Repository<Withdrawal>;
  let trashesRepository: Repository<Trash>;
  let usersRepository: Repository<User>;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    requester = request(app.getHttpServer());

    withdrawalsRepository = app.get<Repository<Withdrawal>>(
      'WithdrawalRepository',
    );
    trashesRepository = app.get<Repository<Trash>>('TrashRepository');
    usersRepository = app.get<Repository<User>>('UserRepository');

    await app.init();
  });

  describe('POST /users', () => {
    let response: ResponseBody;

    beforeEach(async () => {
      response = await requester.post('/users').send(UsersTestData.create);
    });

    it('status', () => {
      expect(response.status).toBe(HttpStatus.CREATED);
    });

    it('data', () => {
      const expected = UsersTestData.create;
      expect(response.body.data).toMatchObject(expected);
    });
  });

  describe('GET /users', () => {
    let response: ResponseBody;

    beforeEach(async () => {
      response = await requester.get('/users');
    });

    it('status', () => {
      expect(response.status).toBe(200);
    });

    it('data', () => {
      expect(response.body.data).toMatchObject([]);
    });
  });

  describe('GET /users/:id', () => {
    let response: ResponseBody;

    beforeEach(async () => {
      const user = await usersRepository.save(UsersTestData.create);
      response = await requester.get(`/users/${user.id}`);
    });

    it('status', () => {
      expect(response.status).toBe(HttpStatus.FOUND);
    });

    it('data', () => {
      const expected = UsersTestData.create;
      expect(response.body.data).toMatchObject(expected);
    });
  });

  it('GET /users/:id (not existed ID)', async () => {
    const id = UsersTestData.notFoundID;

    const result = await requester.get(`/users/${id}`);

    expect(result.status).toBe(HttpStatus.NOT_FOUND);
  });

  describe('PUT /users/:id', () => {
    let response: ResponseBody;

    beforeEach(async () => {
      const user = await usersRepository.save(UsersTestData.create);
      response = await requester
        .put(`/users/${user.id}`)
        .send(UsersTestData.update);
    });

    it('status', () => {
      expect(response.status).toBe(HttpStatus.OK);
    });

    it('data', () => {
      const expected = UsersTestData.update;
      expect(response.body.data).toMatchObject(expected);
    });
  });

  it('PUT /users/:id (not existed ID)', async () => {
    const id = UsersTestData.notFoundID;

    const response = await requester
      .put(`/users/${id}`)
      .send(UsersTestData.update);

    expect(response.status).toBe(HttpStatus.NOT_FOUND);
  });

  it('DELETE /users/:id', async () => {
    const user = await usersRepository.save(UsersTestData.create);

    const response = await requester.delete(`/users/${user.id}`);

    expect(response.status).toBe(HttpStatus.OK);
  });

  it('DELETE /users/:id (not existed ID)', async () => {
    const id = UsersTestData.notFoundID;

    const response = await requester.delete(`/users/${id}`);

    expect(response.status).toBe(HttpStatus.NOT_FOUND);
  });

  afterEach(async () => {
    await withdrawalsRepository.deleteAll();
    await trashesRepository.deleteAll();
    await usersRepository.deleteAll();
  });

  afterAll(async () => {
    await app.close();
  });
});
