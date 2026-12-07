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
import { BranchesService } from './branches.service.js';
import { CreateBranchesDto } from './dto/create-branches.dto.js';
import { IdParamDto } from './dto/id-param.dto.js';

@ApiTags('Branches')
@Controller('branches')
export class BranchesController {
  constructor(private readonly branchesService: BranchesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a Branches record' })
  @ApiCreatedResponse({ description: 'The record was created.' })
  create(@Body() dto: CreateBranchesDto) {
    return this.branchesService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all Branches records' })
  @ApiOkResponse({ description: 'List of records.' })
  findAll() {
    return this.branchesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a Branches record by ID' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ description: 'The requested record.' })
  findOne(@Param() params: IdParamDto) {
    return this.branchesService.findOne(params.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a Branches record by ID' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ description: 'Deletion result.' })
  remove(@Param() params: IdParamDto) {
    return this.branchesService.remove(params.id);
  }
}
