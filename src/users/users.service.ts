import { Injectable } from '@nestjs/common';

import { db } from '../db';
import { users } from '../db/schema';

@Injectable()
export class UsersService {
  async create() {
    return db.insert(users).values({
      name: 'Pravesh',
      email: 'pravesh@gmail.com',
    });
  }

  async findAll() {
    return db.select().from(users);
  }
}