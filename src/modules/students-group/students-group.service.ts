import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { handlePrismaError } from '../../common/prisma-error.js';
import { CreateStudentsGroupDto } from './dto/create-students-group.dto.js';

@Injectable()
export class StudentsGroupService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateStudentsGroupDto) {
    try {
      const record = await this.prisma.studentsGroup.create({ data: dto });
      return this.toPublicRecord(record);
    } catch (error) {
      handlePrismaError(error);
    }
  }

  async findAll() {
    const records = await this.prisma.studentsGroup.findMany({
      orderBy: { id: 'asc' },
    });
    return records.map((record) => this.toPublicRecord(record));
  }

  async findOne(id: number) {
    const record = await this.prisma.studentsGroup.findUnique({
      where: { id },
    });
    if (!record) {
      throw new NotFoundException(`StudentsGroup with ID ${id} was not found.`);
    }
    return this.toPublicRecord(record);
  }

  async remove(id: number) {
    try {
      const record = await this.prisma.studentsGroup.delete({ where: { id } });
      return { message: 'StudentsGroup deleted successfully.', id: record.id };
    } catch (error) {
      handlePrismaError(error);
    }
  }

  private toPublicRecord<T>(record: T) {
    return record;
  }
}
