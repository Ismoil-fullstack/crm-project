import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { handlePrismaError } from '../../common/prisma-error.js';
import { CreateBranchesDto } from './dto/create-branches.dto.js';

@Injectable()
export class BranchesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateBranchesDto) {
    try {
      const record = await this.prisma.branches.create({ data: dto });
      return this.toPublicRecord(record);
    } catch (error) {
      handlePrismaError(error);
    }
  }

  async findAll() {
    const records = await this.prisma.branches.findMany({
      orderBy: { id: 'asc' },
    });
    return records.map((record) => this.toPublicRecord(record));
  }

  async findOne(id: number) {
    const record = await this.prisma.branches.findUnique({
      where: { id },
    });
    if (!record) {
      throw new NotFoundException(`Branches with ID ${id} was not found.`);
    }
    return this.toPublicRecord(record);
  }

  async remove(id: number) {
    try {
      const record = await this.prisma.branches.delete({ where: { id } });
      return { message: 'Branches deleted successfully.', id: record.id };
    } catch (error) {
      handlePrismaError(error);
    }
  }

  private toPublicRecord<T>(record: T) {
    return record;
  }
}
