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
import { TeachersGroupService } from './teachers-group.service.js';
import { CreateTeachersGroupDto } from './dto/create-teachers-group.dto.js';
import { IdParamDto } from './dto/id-param.dto.js';

@ApiTags('TeachersGroup')
@Controller('teachers-group')
export class TeachersGroupController {
  constructor(private readonly teachersGroupService: TeachersGroupService) {}

  @Post()
  @ApiOperation({ summary: 'Create a TeachersGroup record' })
  @ApiCreatedResponse({ description: 'The record was created.' })
  create(@Body() dto: CreateTeachersGroupDto) {
    return this.teachersGroupService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all TeachersGroup records' })
  @ApiOkResponse({ description: 'List of records.' })
  findAll() {
    return this.teachersGroupService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a TeachersGroup record by ID' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ description: 'The requested record.' })
  findOne(@Param() params: IdParamDto) {
    return this.teachersGroupService.findOne(params.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a TeachersGroup record by ID' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ description: 'Deletion result.' })
  remove(@Param() params: IdParamDto) {
    return this.teachersGroupService.remove(params.id);
  }
}
