import type { AppSchema } from '../types';
import type { Request } from 'miragejs/server';

export function getAll(schema: AppSchema) {
  return schema.all('user');
}

export function create(schema: AppSchema, request: Request) {
  const attrs = JSON.parse(request.requestBody);
  return schema.create('user', attrs);
}
