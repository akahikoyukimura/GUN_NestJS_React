import {
  Injectable,
  OnModuleInit,
} from '@nestjs/common';

import {
  readFile,
  writeFile,
  rename,
  mkdir,
} from 'fs/promises';

import { join } from 'path';

@Injectable()
export class JsonStorageService<T extends { id: string }>
  implements OnModuleInit {

  private filePath: string;
  private writeQueue = Promise.resolve();

  constructor(private readonly fileName: string) {
    this.filePath = join(
      process.cwd(),
      'data',
      fileName,
    );
  }

  async onModuleInit() {
    await mkdir(join(process.cwd(), 'data'), {
      recursive: true,
    });

    try {
      await readFile(this.filePath, 'utf-8');
    } catch {
      await writeFile(this.filePath, '[]', 'utf-8');
    }
  }

  private async serialize<R>(
    operation: () => Promise<R>,
  ): Promise<R> {
    const result = this.writeQueue.then(operation);

    this.writeQueue = result.then(
      () => undefined,
      () => undefined,
    );

    return result;
  }

  private async readFileData(): Promise<T[]> {
    const content = await readFile(
      this.filePath,
      'utf-8',
    );

    return JSON.parse(content) as T[];
  }

  private async saveFileData(data: T[]) {
    const tempPath = `${this.filePath}.tmp`;

    await writeFile(
      tempPath,
      JSON.stringify(data, null, 2),
      'utf-8',
    );

    await rename(tempPath, this.filePath);
  }

  async findAll(): Promise<T[]> {
    return this.serialize(() => this.readFileData());
  }

  async findById(id: string): Promise<T | undefined> {
    return this.serialize(async () => {
      const data = await this.readFileData();

      return data.find(item => item.id === id);
    });
  }

  async insert(item: T): Promise<T> {
    return this.serialize(async () => {
      const data = await this.readFileData();

      data.push(item);

      await this.saveFileData(data);

      return item;
    });
  }

  async update(
    id: string,
    updates: Partial<T>,
  ): Promise<T | undefined> {
    return this.serialize(async () => {
      const data = await this.readFileData();

      const index = data.findIndex(
        item => item.id === id,
      );

      if (index === -1) return undefined;

      data[index] = {
        ...data[index],
        ...updates,
      };

      await this.saveFileData(data);

      return data[index];
    });
  }
}