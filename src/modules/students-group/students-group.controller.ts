import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { StudentsGroupService } from './students-group.service.js';
import { CreateStudentsGroupDto } from './dto/create-students-group.dto.js';
import { IdParamDto } from './dto/id-param.dto.js';

@ApiTags('StudentsGroup')
@Controller('students-group')
export class StudentsGroupController {
  constructor(private readonly studentsGroupService: StudentsGroupService) {}

  @Post()
  @ApiOperation({ summary: 'Create a StudentsGroup record' })
  @ApiCreatedResponse({ description: 'The record was created.' })
  create(@Body() dto: CreateStudentsGroupDto) {
    return this.studentsGroupService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all StudentsGroup records' })
  @ApiOkResponse({ description: 'List of records.' })
  findAll() {
    return this.studentsGroupService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a StudentsGroup record by ID' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ description: 'The requested record.' })
  findOne(@Param() params: IdParamDto) {
    return this.studentsGroupService.findOne(params.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a StudentsGroup record by ID' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ description: 'Deletion result.' })
  remove(@Param() params: IdParamDto) {
    return this.studentsGroupService.remove(params.id);
  }
}
