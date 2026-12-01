import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { CoursEtudiant } from '../../cours-etudiant/entities/cours-etudiant.entity';

@Entity('etudiant')
export class Etudiant {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nom: string;

  @Column({ length: 100 })
  prenom: string;

  @Column({ length: 150, unique: true })
  email: string;

  @Column({ type: 'date', nullable: true })
  dateNaissance?: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => CoursEtudiant, (inscription) => inscription.etudiant)
  inscriptions: CoursEtudiant[];
}
