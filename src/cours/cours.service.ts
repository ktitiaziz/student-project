import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCoursDto } from './dto/create-cours.dto';
import { UpdateCoursDto } from './dto/update-cours.dto';
import { Cours } from './entities/cours.entity';

@Injectable()
export class CoursService {
  constructor(
    @InjectRepository(Cours)
    private readonly coursRepository: Repository<Cours>,
  ) {}

  create(createCoursDto: CreateCoursDto): Promise<Cours> {
    return this.coursRepository.save(this.coursRepository.create(createCoursDto));
  }

  findAll(): Promise<Cours[]> {
    return this.coursRepository.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number): Promise<Cours> {
    const cours = await this.coursRepository.findOne({
      where: { id },
      relations: { inscriptions: { etudiant: true } },
    });
    if (!cours) {
      throw new NotFoundException(`Cours #${id} introuvable`);
    }
    return cours;
  }

  async update(id: number, updateCoursDto: UpdateCoursDto): Promise<Cours> {
    await this.findOne(id);
    await this.coursRepository.update(id, updateCoursDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const cours = await this.findOne(id);
    await this.coursRepository.remove(cours);
  }
}
