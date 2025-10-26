import { HttpStatus, INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { App } from 'supertest/types';
import request from 'supertest';
import { WithdrawalsTestData } from '../src/withdrawals/test-data/withdrawals-test-data';
import { AppModule } from '../src/app.module';
import { Repository } from 'typeorm';
import { User } from '../src/users/user.entity';
import { UsersTestData } from '../src/users/test-data/users-test-data';
import TestAgent from 'supertest/lib/agent';
import { ResponseBody } from './types/response-body';
import { Withdrawal } from '../src/withdrawals/withdrawal.entity';
import { Trash } from '../src/trashes/trash.entity';

describe('WithdrawalsController  (e2e)', () => {
  let app: INestApplication<App>;

  let withdrawalsRepository: Repository<Withdrawal>;
  let trashesRepository: Repository<Trash>;
  let usersRepository: Repository<User>;

  let requester: TestAgent;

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

  function postWithdrawal(userId: number) {
    const data = { ...WithdrawalsTestData.create, userId };
    return requester.post('/withdrawals').send(data);
  }

  function getWithdrawal(id: number) {
    return requester.get(`/withdrawals/${id}`);
  }

  function getWithdrawalOfUser(userId: number) {
    return requester.get(`/withdrawals?userId=${userId}`);
  }

  function updateWithdrawal(id: number) {
    return requester.put(`/withdrawals/${id}`).send(WithdrawalsTestData.update);
  }

  function deleteWithdrawal(id: number) {
    return requester.delete(`/withdrawals/${id}`);
  }

  describe('POST /withdrawals', () => {
    let response: ResponseBody;

    beforeEach(async () => {
      const user = await usersRepository.save(UsersTestData.create);
      response = await postWithdrawal(user.id);
    });

    it('status', () => {
      expect(response.status).toBe(HttpStatus.CREATED);
    });

    it('data', () => {
      expect(response.body.data).toMatchObject(WithdrawalsTestData.create);
    });
  });

  it('POST /withdrawals (not existed userID)', async () => {
    const response = await postWithdrawal(UsersTestData.notFoundID);
    return expect(response.status).toBe(HttpStatus.NOT_FOUND);
  });

  describe('GET /withdrawals/:id', () => {
    let response: ResponseBody;

    beforeEach(async () => {
      const withdrawal = await withdrawalsRepository.save(
        WithdrawalsTestData.create,
      );
      response = await getWithdrawal(withdrawal.id);
    });

    it('status', () => {
      expect(response.status).toBe(HttpStatus.FOUND);
    });

    it('data', () => {
      const expected = WithdrawalsTestData.create;
      expect(response.body.data).toMatchObject(expected);
    });
  });

  it('GET /withdrawals/:id (not existed ID)', async () => {
    const response = await getWithdrawal(WithdrawalsTestData.notFoundID);
    return expect(response.status).toBe(HttpStatus.NOT_FOUND);
  });

  describe('GET /withdrawals?userId', () => {
    let response: ResponseBody;

    beforeEach(async () => {
      const user = await usersRepository.save(UsersTestData.create);
      response = await getWithdrawalOfUser(user.id);
    });

    it('status', () => {
      expect(response.status).toBe(HttpStatus.OK);
    });

    it('data', () => {
      expect(response.body.data).toMatchObject([]);
    });
  });

  describe('PUT /withdrawals/:id', () => {
    let response: ResponseBody;

    beforeEach(async () => {
      const withdrawal = await withdrawalsRepository.save(
        WithdrawalsTestData.create,
      );
      response = await updateWithdrawal(withdrawal.id);
    });

    it('status', () => {
      expect(response.status).toBe(HttpStatus.OK);
    });

    it('data', () => {
      const expected = WithdrawalsTestData.update;
      expect(response.body.data).toMatchObject(expected);
    });
  });

  describe('PUT /withdrawals/:id (not existed ID)', () => {
    let response: ResponseBody;

    beforeEach(async () => {
      response = await updateWithdrawal(WithdrawalsTestData.notFoundID);
    });

    it('status', () => {
      return expect(response.status).toBe(HttpStatus.NOT_FOUND);
    });
  });

  describe('DELETE /withdrawals/:id', () => {
    let response: ResponseBody;

    beforeEach(async () => {
      const withdrawal = await withdrawalsRepository.save(
        WithdrawalsTestData.create,
      );
      response = await deleteWithdrawal(withdrawal.id);
    });

    it('status', () => {
      expect(response.status).toBe(HttpStatus.OK);
    });

    it('data', () => {
      const expected = WithdrawalsTestData.create;
      expect(response.body.data).toMatchObject(expected);
    });
  });

  it('DELETE /withdrawals/:id (not existed ID)', async () => {
    const response = await deleteWithdrawal(WithdrawalsTestData.notFoundID);
    return expect(response.status).toBe(HttpStatus.NOT_FOUND);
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
