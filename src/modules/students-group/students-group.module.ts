import { Module } from '@nestjs/common';
import { StudentsGroupController } from './students-group.controller.js';
import { StudentsGroupService } from './students-group.service.js';

@Module({
  controllers: [StudentsGroupController],
  providers: [StudentsGroupService],
})
export class StudentsGroupModule {}
