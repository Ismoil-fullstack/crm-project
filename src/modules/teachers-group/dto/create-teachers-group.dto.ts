import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsDate, IsEmail, IsEnum, IsInt, IsNumber, IsOptional, IsString, Min, MinLength } from 'class-validator';
import { Type } from 'class-transformer';
import { Status } from '../../../generated/prisma/client.js';

export class CreateTeachersGroupDto {
  @ApiProperty()
  @IsInt()
  @Min(1)
  teacher_id: number;

  @ApiProperty()
  @IsInt()
  @Min(1)
  group_id: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsEnum(Status)
  status?: Status;

}
