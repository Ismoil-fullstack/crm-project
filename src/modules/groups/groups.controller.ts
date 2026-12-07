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
import { GroupsService } from './groups.service.js';
import { CreateGroupsDto } from './dto/create-groups.dto.js';
import { IdParamDto } from './dto/id-param.dto.js';

@ApiTags('Groups')
@Controller('groups')
export class GroupsController {
  constructor(private readonly groupsService: GroupsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a Groups record' })
  @ApiCreatedResponse({ description: 'The record was created.' })
  create(@Body() dto: CreateGroupsDto) {
    return this.groupsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all Groups records' })
  @ApiOkResponse({ description: 'List of records.' })
  findAll() {
    return this.groupsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a Groups record by ID' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ description: 'The requested record.' })
  findOne(@Param() params: IdParamDto) {
    return this.groupsService.findOne(params.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a Groups record by ID' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ description: 'Deletion result.' })
  remove(@Param() params: IdParamDto) {
    return this.groupsService.remove(params.id);
  }
}
