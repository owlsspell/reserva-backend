import { IsOptional, IsString, IsInt, Min, Max, IsEnum } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { ListResourcesQuery } from '../../application/list-resources.use-case';

export class ListResourcesQueryDto implements ListResourcesQuery {
  @ApiPropertyOptional({
    example: 20,
    minimum: 1,
    maximum: 100,
    description: 'Number of items to return',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number;

  @ApiPropertyOptional({ example: 'eyJpZCI6...', description: 'Pagination cursor' })
  @IsOptional()
  @IsString()
  cursor?: string;

  @ApiPropertyOptional({
    enum: ['room', 'desk', 'court'],
    example: 'room',
    description: 'Filter by resource type (room, desk, court)',
  })
  @IsOptional()
  @IsEnum(['room', 'desk', 'court'])
  type?: string;

  @ApiPropertyOptional({ example: 'Kyiv', description: 'Filter by city' })
  @IsOptional()
  @IsString()
  city?: string;

  @ApiPropertyOptional({ example: 4, minimum: 1, description: 'Minimum capacity filter' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  minCapacity?: number;

  @ApiPropertyOptional({ example: 'conference', description: 'Search query for name/description' })
  @IsOptional()
  @IsString()
  q?: string;
}
