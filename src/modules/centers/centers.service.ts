import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { handlePrismaError } from '../../common/prisma-error.js';
import { CreateCentersDto } from './dto/create-centers.dto.js';

@Injectable()
export class CentersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateCentersDto) {
    try {
      const record = await this.prisma.centers.create({ data: dto });
      return this.toPublicRecord(record);
    } catch (error) {
      handlePrismaError(error);
    }
  }

  async findAll() {
    const records = await this.prisma.centers.findMany({
      orderBy: { id: 'asc' },
    });
    return records.map((record) => this.toPublicRecord(record));
  }

  async findOne(id: number) {
    const record = await this.prisma.centers.findUnique({
      where: { id },
    });
    if (!record) {
      throw new NotFoundException(`Centers with ID ${id} was not found.`);
    }
    return this.toPublicRecord(record);
  }

  async remove(id: number) {
    try {
      const record = await this.prisma.centers.delete({ where: { id } });
      return { message: 'Centers deleted successfully.', id: record.id };
    } catch (error) {
      handlePrismaError(error);
    }
  }

  private toPublicRecord<T>(record: T) {
    const { password: _password, ...publicRecord } = record as T & { password?: string };
    return publicRecord;
  }
}
