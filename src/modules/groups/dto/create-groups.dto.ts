import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsDate, IsEmail, IsEnum, IsInt, IsNumber, IsOptional, IsString, Min, MinLength } from 'class-validator';
import { Type } from 'class-transformer';
import { Status, Weekdays } from '../../../generated/prisma/client.js';

export class CreateGroupsDto {
  @ApiProperty()
  @IsInt()
  @Min(1)
  branch_id: number;

  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsInt()
  @Min(1)
  course_id: number;

  @ApiProperty()
  @IsInt()
  @Min(1)
  room_id: number;

  @ApiProperty({ enum: Weekdays, isArray: true })
  @IsArray()
  @IsEnum(Weekdays, { each: true })
  week_days: Weekdays[];

  @ApiProperty()
  @IsString()
  start_time: string;

  @ApiProperty()
  @Type(() => Date)
  @IsDate()
  start_date: Date;

  @ApiPropertyOptional()
  @IsOptional()
  @IsEnum(Status)
  status?: Status;

}
