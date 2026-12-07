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
import { CentersService } from './centers.service.js';
import { CreateCentersDto } from './dto/create-centers.dto.js';
import { IdParamDto } from './dto/id-param.dto.js';

@ApiTags('Centers')
@Controller('centers')
export class CentersController {
  constructor(private readonly centersService: CentersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a Centers record' })
  @ApiCreatedResponse({ description: 'The record was created.' })
  create(@Body() dto: CreateCentersDto) {
    return this.centersService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all Centers records' })
  @ApiOkResponse({ description: 'List of records.' })
  findAll() {
    return this.centersService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a Centers record by ID' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ description: 'The requested record.' })
  findOne(@Param() params: IdParamDto) {
    return this.centersService.findOne(params.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a Centers record by ID' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ description: 'Deletion result.' })
  remove(@Param() params: IdParamDto) {
    return this.centersService.remove(params.id);
  }
}
