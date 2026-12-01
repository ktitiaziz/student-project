import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cours } from '../cours/entities/cours.entity';
import { Etudiant } from '../etudiant/entities/etudiant.entity';
import { CoursEtudiantController } from './cours-etudiant.controller';
import { CoursEtudiantService } from './cours-etudiant.service';
import { CoursEtudiant } from './entities/cours-etudiant.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CoursEtudiant, Etudiant, Cours])],
  controllers: [CoursEtudiantController],
  providers: [CoursEtudiantService],
})
export class CoursEtudiantModule {}
