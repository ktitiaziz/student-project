import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
import { Cours } from '../../cours/entities/cours.entity';
import { Etudiant } from '../../etudiant/entities/etudiant.entity';

@Entity('cours_etudiant')
@Unique('UQ_cours_etudiant', ['etudiantId', 'coursId'])
export class CoursEtudiant {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  etudiantId: number;

  @Column()
  coursId: number;

  @ManyToOne(() => Etudiant, (etudiant) => etudiant.inscriptions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'etudiantId' })
  etudiant: Etudiant;

  @ManyToOne(() => Cours, (cours) => cours.inscriptions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'coursId' })
  cours: Cours;

  @Column({
    type: 'decimal',
    precision: 4,
    scale: 2,
    nullable: true,
    transformer: {
      to: (value?: number | null) => value,
      from: (value?: string | null) => (value == null ? null : Number(value)),
    },
  })
  note?: number | null;

  @CreateDateColumn()
  dateInscription: Date;
}
