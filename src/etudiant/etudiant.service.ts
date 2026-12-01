import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto';
import { Etudiant } from './entities/etudiant.entity';

@Injectable()
export class EtudiantService {
  constructor(
    @InjectRepository(Etudiant)
    private readonly etudiantRepository: Repository<Etudiant>,
  ) {}

  async create(createEtudiantDto: CreateEtudiantDto): Promise<Etudiant> {
    await this.ensureEmailAvailable(createEtudiantDto.email);
    return this.etudiantRepository.save(this.etudiantRepository.create(createEtudiantDto));
  }

  findAll(): Promise<Etudiant[]> {
    return this.etudiantRepository.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number): Promise<Etudiant> {
    const etudiant = await this.etudiantRepository.findOne({
      where: { id },
      relations: { inscriptions: { cours: true } },
    });
    if (!etudiant) {
      throw new NotFoundException(`Etudiant #${id} introuvable`);
    }
    return etudiant;
  }

  async update(id: number, updateEtudiantDto: UpdateEtudiantDto): Promise<Etudiant> {
    const etudiant = await this.findOne(id);
    if (updateEtudiantDto.email && updateEtudiantDto.email !== etudiant.email) {
      await this.ensureEmailAvailable(updateEtudiantDto.email);
    }
    await this.etudiantRepository.update(id, updateEtudiantDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const etudiant = await this.findOne(id);
    await this.etudiantRepository.remove(etudiant);
  }

  private async ensureEmailAvailable(email: string): Promise<void> {
    if (await this.etudiantRepository.exists({ where: { email } })) {
      throw new ConflictException(`L'email ${email} est déjà utilisé`);
    }
  }
}
