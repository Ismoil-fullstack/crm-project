import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { handlePrismaError } from '../../common/prisma-error.js';
import { CreateTeachersDto } from './dto/create-teachers.dto.js';

@Injectable()
export class TeachersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateTeachersDto) {
    try {
      const record = await this.prisma.teachers.create({ data: dto });
      return this.toPublicRecord(record);
    } catch (error) {
      handlePrismaError(error);
    }
  }

  async findAll() {
    const records = await this.prisma.teachers.findMany({
      orderBy: { id: 'asc' },
    });
    return records.map((record) => this.toPublicRecord(record));
  }

  async findOne(id: number) {
    const record = await this.prisma.teachers.findUnique({
      where: { id },
    });
    if (!record) {
      throw new NotFoundException(`Teachers with ID ${id} was not found.`);
    }
    return this.toPublicRecord(record);
  }

  async remove(id: number) {
    try {
      const record = await this.prisma.teachers.delete({ where: { id } });
      return { message: 'Teachers deleted successfully.', id: record.id };
    } catch (error) {
      handlePrismaError(error);
    }
  }

  private toPublicRecord<T>(record: T) {
    const { password: _password, ...publicRecord } = record as T & { password?: string };
    return publicRecord;
  }
}
