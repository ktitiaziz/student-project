import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { CoursEtudiant } from '../../cours-etudiant/entities/cours-etudiant.entity';

@Entity('cours')
export class Cours {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  titre: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'int', default: 0 })
  credits: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => CoursEtudiant, (inscription) => inscription.cours)
  inscriptions: CoursEtudiant[];
}
