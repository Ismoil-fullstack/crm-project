import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { handlePrismaError } from '../../common/prisma-error.js';
import { CreateGroupsDto } from './dto/create-groups.dto.js';

@Injectable()
export class GroupsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateGroupsDto) {
    try {
      const record = await this.prisma.groups.create({ data: dto });
      return this.toPublicRecord(record);
    } catch (error) {
      handlePrismaError(error);
    }
  }

  async findAll() {
    const records = await this.prisma.groups.findMany({
      orderBy: { id: 'asc' },
    });
    return records.map((record) => this.toPublicRecord(record));
  }

  async findOne(id: number) {
    const record = await this.prisma.groups.findUnique({
      where: { id },
    });
    if (!record) {
      throw new NotFoundException(`Groups with ID ${id} was not found.`);
    }
    return this.toPublicRecord(record);
  }

  async remove(id: number) {
    try {
      const record = await this.prisma.groups.delete({ where: { id } });
      return { message: 'Groups deleted successfully.', id: record.id };
    } catch (error) {
      handlePrismaError(error);
    }
  }

  private toPublicRecord<T>(record: T) {
    return record;
  }
}
