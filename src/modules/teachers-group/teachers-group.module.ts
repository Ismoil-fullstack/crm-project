import { Module } from '@nestjs/common';
import { TeachersGroupController } from './teachers-group.controller.js';
import { TeachersGroupService } from './teachers-group.service.js';

@Module({
  controllers: [TeachersGroupController],
  providers: [TeachersGroupService],
})
export class TeachersGroupModule {}
