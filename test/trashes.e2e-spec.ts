import { HttpStatus, INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import TestAgent from 'supertest/lib/agent';
import { AppModule } from '../src/app.module';
import request from 'supertest';
import { App } from 'supertest/types';
import { TrashesTestData } from '../src/trashes/test-data/trashes-test-data';
import { UsersTestData } from '../src/users/test-data/users-test-data';
import { Repository } from 'typeorm';
import { Trash } from '../src/trashes/trash.entity';
import { User } from '../src/users/user.entity';
import { ResponseBody } from './types/response-body';

describe('trashesController (e2e)', () => {
  let app: INestApplication<App>;
  let requester: TestAgent;
  let trashesRepository: Repository<Trash>;
  let usersRepository: Repository<User>;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    requester = request(app.getHttpServer());
    trashesRepository = app.get<Repository<Trash>>('TrashRepository');
    usersRepository = app.get<Repository<User>>('UserRepository');

    await app.init();
  });

  function postData(userId: number) {
    return { ...TrashesTestData.create, userId };
  }

  describe('POST /trashes', () => {
    let response: ResponseBody;

    beforeAll(async () => {
      const user = await usersRepository.save(UsersTestData.create);
      const data = postData(user.id);
      response = await requester.post('/trashes').send(data);
    });

    it('status', () => {
      expect(response.status).toBe(HttpStatus.CREATED);
    });

    it('data', () => {
      expect(response.body.data).toMatchObject(TrashesTestData.create);
    });
  });

  it('POST /trashes (not existed userID)', async () => {
    const data = postData(UsersTestData.notFoundID);

    const response = await requester.post('/trashes').send(data);

    expect(response.status).toBe(HttpStatus.NOT_FOUND);
  });

  describe('GET /trashes/:id', () => {
    let response: ResponseBody;

    beforeAll(async () => {
      const trash = await trashesRepository.save(TrashesTestData.create);
      response = await requester.get(`/trashes/${trash.id}`);
    });

    it('status', () => {
      expect(response.status).toBe(HttpStatus.FOUND);
    });

    it('data', () => {
      expect(response.body.data).toMatchObject(TrashesTestData.create);
    });
  });

  it('GET /trashes/:id (not existed ID)', async () => {
    const id = TrashesTestData.notFoundID;

    const response = await requester.get(`/trashes/${id}`);

    expect(response.status).toBe(HttpStatus.NOT_FOUND);
  });

  describe('GET /trashes?userId', () => {
    let response: ResponseBody;

    beforeAll(async () => {
      const user = await usersRepository.save(UsersTestData.create);
      response = await requester.get(`/trashes?userId=${user.id}`);
    });

    it('status', () => {
      expect(response.status).toBe(HttpStatus.OK);
    });

    it('data', () => {
      expect(response.body.data).toEqual([]);
    });
  });

  describe('PUT /trashes/:id', () => {
    let response: ResponseBody;

    beforeAll(async () => {
      const trash = await trashesRepository.save(TrashesTestData.create);
      const data = TrashesTestData.update;
      response = await requester.put(`/trashes/${trash.id}`).send(data);
    });

    it('status', () => {
      expect(response.status).toBe(HttpStatus.OK);
    });

    it('data', () => {
      expect(response.body.data).toMatchObject(TrashesTestData.update);
    });
  });

  it('PUT /trashes/:id (not existed ID)', async () => {
    const id = TrashesTestData.notFoundID;
    const data = TrashesTestData.update;

    const response = await requester.put(`/trashes/${id}`).send(data);

    expect(response.status).toBe(HttpStatus.NOT_FOUND);
  });

  describe('DELETE /trashes/:id', () => {
    let response: ResponseBody;

    beforeAll(async () => {
      const trash = await trashesRepository.save(TrashesTestData.create);
      response = await requester.delete(`/trashes/${trash.id}`);
    });

    it('status', () => {
      expect(response.status).toBe(HttpStatus.OK);
    });

    it('data', () => {
      expect(response.body.data).toMatchObject(TrashesTestData.create);
    });
  });

  it('DELETE /trashes/:id (not existed ID)', async () => {
    const id = TrashesTestData.notFoundID;

    const response: ResponseBody = await requester.delete(`/trashes/${id}`);

    expect(response.status).toBe(HttpStatus.NOT_FOUND);
  });

  afterEach(async () => {
    await trashesRepository.deleteAll();
  });

  afterAll(async () => {
    await app.close();
  });
});
