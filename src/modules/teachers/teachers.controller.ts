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
import { TeachersService } from './teachers.service.js';
import { CreateTeachersDto } from './dto/create-teachers.dto.js';
import { IdParamDto } from './dto/id-param.dto.js';

@ApiTags('Teachers')
@Controller('teachers')
export class TeachersController {
  constructor(private readonly teachersService: TeachersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a Teachers record' })
  @ApiCreatedResponse({ description: 'The record was created.' })
  create(@Body() dto: CreateTeachersDto) {
    return this.teachersService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all Teachers records' })
  @ApiOkResponse({ description: 'List of records.' })
  findAll() {
    return this.teachersService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a Teachers record by ID' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ description: 'The requested record.' })
  findOne(@Param() params: IdParamDto) {
    return this.teachersService.findOne(params.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a Teachers record by ID' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ description: 'Deletion result.' })
  remove(@Param() params: IdParamDto) {
    return this.teachersService.remove(params.id);
  }
}
