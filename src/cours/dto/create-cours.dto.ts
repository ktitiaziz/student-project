import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';

export class CreateCoursDto {
  @ApiProperty({ example: 'Bases de données' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  titre: string;

  @ApiPropertyOptional({ example: 'Modélisation relationnelle et SQL' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: 6, minimum: 0, maximum: 30 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(30)
  credits?: number;
}
