import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { handlePrismaError } from '../../common/prisma-error.js';
import { CreateTeachersGroupDto } from './dto/create-teachers-group.dto.js';

@Injectable()
export class TeachersGroupService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateTeachersGroupDto) {
    try {
      const record = await this.prisma.teachersGroup.create({ data: dto });
      return this.toPublicRecord(record);
    } catch (error) {
      handlePrismaError(error);
    }
  }

  async findAll() {
    const records = await this.prisma.teachersGroup.findMany({
      orderBy: { id: 'asc' },
    });
    return records.map((record) => this.toPublicRecord(record));
  }

  async findOne(id: number) {
    const record = await this.prisma.teachersGroup.findUnique({
      where: { id },
    });
    if (!record) {
      throw new NotFoundException(`TeachersGroup with ID ${id} was not found.`);
    }
    return this.toPublicRecord(record);
  }

  async remove(id: number) {
    try {
      const record = await this.prisma.teachersGroup.delete({ where: { id } });
      return { message: 'TeachersGroup deleted successfully.', id: record.id };
    } catch (error) {
      handlePrismaError(error);
    }
  }

  private toPublicRecord<T>(record: T) {
    return record;
  }
}
