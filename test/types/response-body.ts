import { Response } from 'supertest';
import { Body } from './body';

export type ResponseBody = Omit<Response, 'body'> & { body: Body };
