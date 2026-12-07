import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './core/database/prisma.module.js';
import { CentersModule } from './modules/centers/centers.module.js';
import { BranchesModule } from './modules/branches/branches.module.js';
import { RoomsModule } from './modules/rooms/rooms.module.js';
import { CoursesModule } from './modules/courses/courses.module.js';
import { TeachersModule } from './modules/teachers/teachers.module.js';
import { StudentsModule } from './modules/students/students.module.js';
import { GroupsModule } from './modules/groups/groups.module.js';
import { TeachersGroupModule } from './modules/teachers-group/teachers-group.module.js';
import { StudentsGroupModule } from './modules/students-group/students-group.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    PrismaModule,
    CentersModule,
    BranchesModule,
    RoomsModule,
    CoursesModule,
    TeachersModule,
    StudentsModule,
    GroupsModule,
    TeachersGroupModule,
    StudentsGroupModule,
  ],
})
export class AppModule {}
