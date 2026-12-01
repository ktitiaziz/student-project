import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CoursEtudiantService } from './cours-etudiant.service';
import { CreateCoursEtudiantDto } from './dto/create-cours-etudiant.dto';
import { UpdateCoursEtudiantDto } from './dto/update-cours-etudiant.dto';

@ApiTags('cours-etudiant')
@Controller('cours-etudiant')
export class CoursEtudiantController {
  constructor(private readonly coursEtudiantService: CoursEtudiantService) {}

  @Post()
  create(@Body() createCoursEtudiantDto: CreateCoursEtudiantDto) {
    return this.coursEtudiantService.create(createCoursEtudiantDto);
  }

  @Get()
  findAll() {
    return this.coursEtudiantService.findAll();
  }

  @Get('etudiant/:etudiantId')
  findByEtudiant(@Param('etudiantId', ParseIntPipe) etudiantId: number) {
    return this.coursEtudiantService.findByEtudiant(etudiantId);
  }

  @Get('cours/:coursId')
  findByCours(@Param('coursId', ParseIntPipe) coursId: number) {
    return this.coursEtudiantService.findByCours(coursId);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.coursEtudiantService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateCoursEtudiantDto: UpdateCoursEtudiantDto) {
    return this.coursEtudiantService.update(id, updateCoursEtudiantDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.coursEtudiantService.remove(id);
  }
}
