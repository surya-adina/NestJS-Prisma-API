import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private prisma!: PrismaClient;

  async onModuleInit() {
    const url = process.env.DATABASE_URL;
    if (!url) {
      throw new Error(
        'DATABASE_URL is missing. Add it to your .env and load it in Nest.',
      );
    }

    const pool = new Pool({ connectionString: url });
    const adapter = new PrismaPg(pool);

    this.prisma = new PrismaClient({ adapter }); // ✅ required in Prisma 7
    await this.prisma.$connect();
  }

  async onModuleDestroy() {
    await this.prisma?.$disconnect();
  }

  // Expose Prisma for other services
  get client() {
    return this.prisma;
  }
}
