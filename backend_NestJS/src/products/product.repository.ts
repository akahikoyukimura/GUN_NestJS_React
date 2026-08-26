import { Injectable } from '@nestjs/common';
import { JsonDatabaseService } from '../database/json-database.service';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductRepository {
  private readonly fileName = 'product.json';

  constructor(private readonly db: JsonDatabaseService) {}

  async findAll(): Promise<Product[]> {
    return this.db.read<Product>(this.fileName);
  }

  //   async findByEmail(email: string): Promise<User | undefined> {
  //     const users = await this.findAll();

  //     return users.find((user) => user.email === email);
  //   }

  //   async save(user: User): Promise<User> {
  //     const users = await this.findAll();

  //     users.push(user);

  //     await this.db.write(this.fileName, users);

  //     return user;
  //   }
}
