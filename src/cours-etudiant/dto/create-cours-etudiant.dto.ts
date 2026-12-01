import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNumber, IsOptional, IsPositive, Max, Min } from 'class-validator';

export class CreateCoursEtudiantDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @IsPositive()
  etudiantId: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @IsPositive()
  coursId: number;

  @ApiPropertyOptional({ example: 15.5, minimum: 0, maximum: 20 })
  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(20)
  note?: number;
}
