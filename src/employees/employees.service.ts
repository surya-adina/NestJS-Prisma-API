import { Injectable } from '@nestjs/common';
import { Prisma, Employee } from '@prisma/client';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class EmployeesService {
  constructor(private readonly db: DatabaseService) {}

  async create(createEmployeeDto: Prisma.EmployeeCreateInput) {
    return this.db.client.employee.create({
      data: createEmployeeDto,
    });
  }

  async findAll(role?: 'INTERN' | 'ENGINEER' | 'ADMIN'): Promise<Employee[]> {
    if (role)
      return this.db.client.employee.findMany({
        where: {
          role,
        },
      });
    return this.db.client.employee.findMany();
  }

  async findOne(id: number) {
    return this.db.client.employee.findUnique({
      where: {
        id,
      },
    });
  }

  async update(id: number, updateEmployeeDto: Prisma.EmployeeUpdateInput) {
    return this.db.client.employee.update({
      where: {
        id,
      },
      data: updateEmployeeDto,
    });
  }

  async remove(id: number) {
    return this.db.client.employee.delete({
      where: {
        id,
      },
    });
  }
}
