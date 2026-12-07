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
import { RoomsService } from './rooms.service.js';
import { CreateRoomsDto } from './dto/create-rooms.dto.js';
import { IdParamDto } from './dto/id-param.dto.js';

@ApiTags('Rooms')
@Controller('rooms')
export class RoomsController {
  constructor(private readonly roomsService: RoomsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a Rooms record' })
  @ApiCreatedResponse({ description: 'The record was created.' })
  create(@Body() dto: CreateRoomsDto) {
    return this.roomsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all Rooms records' })
  @ApiOkResponse({ description: 'List of records.' })
  findAll() {
    return this.roomsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a Rooms record by ID' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ description: 'The requested record.' })
  findOne(@Param() params: IdParamDto) {
    return this.roomsService.findOne(params.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a Rooms record by ID' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ description: 'Deletion result.' })
  remove(@Param() params: IdParamDto) {
    return this.roomsService.remove(params.id);
  }
}
