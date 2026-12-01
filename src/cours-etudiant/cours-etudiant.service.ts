import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cours } from '../cours/entities/cours.entity';
import { Etudiant } from '../etudiant/entities/etudiant.entity';
import { CreateCoursEtudiantDto } from './dto/create-cours-etudiant.dto';
import { UpdateCoursEtudiantDto } from './dto/update-cours-etudiant.dto';
import { CoursEtudiant } from './entities/cours-etudiant.entity';

@Injectable()
export class CoursEtudiantService {
  constructor(
    @InjectRepository(CoursEtudiant)
    private readonly coursEtudiantRepository: Repository<CoursEtudiant>,
    @InjectRepository(Etudiant)
    private readonly etudiantRepository: Repository<Etudiant>,
    @InjectRepository(Cours)
    private readonly coursRepository: Repository<Cours>,
  ) {}

  async create(createCoursEtudiantDto: CreateCoursEtudiantDto): Promise<CoursEtudiant> {
    const { etudiantId, coursId } = createCoursEtudiantDto;
    await this.ensureEtudiantExists(etudiantId);
    await this.ensureCoursExists(coursId);
    await this.ensureNotAlreadyEnrolled(etudiantId, coursId);

    const saved = await this.coursEtudiantRepository.save(
      this.coursEtudiantRepository.create(createCoursEtudiantDto),
    );
    return this.findOne(saved.id);
  }

  findAll(): Promise<CoursEtudiant[]> {
    return this.coursEtudiantRepository.find({
      relations: { etudiant: true, cours: true },
      order: { id: 'ASC' },
    });
  }

  async findByEtudiant(etudiantId: number): Promise<CoursEtudiant[]> {
    await this.ensureEtudiantExists(etudiantId);
    return this.coursEtudiantRepository.find({
      where: { etudiantId },
      relations: { cours: true },
      order: { id: 'ASC' },
    });
  }

  async findByCours(coursId: number): Promise<CoursEtudiant[]> {
    await this.ensureCoursExists(coursId);
    return this.coursEtudiantRepository.find({
      where: { coursId },
      relations: { etudiant: true },
      order: { id: 'ASC' },
    });
  }

  async findOne(id: number): Promise<CoursEtudiant> {
    const inscription = await this.coursEtudiantRepository.findOne({
      where: { id },
      relations: { etudiant: true, cours: true },
    });
    if (!inscription) {
      throw new NotFoundException(`Inscription #${id} introuvable`);
    }
    return inscription;
  }

  async update(id: number, updateCoursEtudiantDto: UpdateCoursEtudiantDto): Promise<CoursEtudiant> {
    const inscription = await this.findOne(id);
    const etudiantId = updateCoursEtudiantDto.etudiantId ?? inscription.etudiantId;
    const coursId = updateCoursEtudiantDto.coursId ?? inscription.coursId;

    if (etudiantId !== inscription.etudiantId) await this.ensureEtudiantExists(etudiantId);
    if (coursId !== inscription.coursId) await this.ensureCoursExists(coursId);
    if (etudiantId !== inscription.etudiantId || coursId !== inscription.coursId) {
      await this.ensureNotAlreadyEnrolled(etudiantId, coursId);
    }

    await this.coursEtudiantRepository.update(id, updateCoursEtudiantDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const inscription = await this.findOne(id);
    await this.coursEtudiantRepository.remove(inscription);
  }

  private async ensureEtudiantExists(id: number): Promise<void> {
    if (!(await this.etudiantRepository.exists({ where: { id } }))) {
      throw new NotFoundException(`Etudiant #${id} introuvable`);
    }
  }

  private async ensureCoursExists(id: number): Promise<void> {
    if (!(await this.coursRepository.exists({ where: { id } }))) {
      throw new NotFoundException(`Cours #${id} introuvable`);
    }
  }

  private async ensureNotAlreadyEnrolled(etudiantId: number, coursId: number): Promise<void> {
    if (await this.coursEtudiantRepository.exists({ where: { etudiantId, coursId } })) {
      throw new ConflictException(
        `L'étudiant #${etudiantId} est déjà inscrit au cours #${coursId}`,
      );
    }
  }
}
