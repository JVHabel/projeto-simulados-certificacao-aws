import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';
import { QuestionResult } from './question-result.entity';

@Entity('session_results')
export class SessionResult {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: string;

  @Column()
  certification: string;

  @Column()
  mode: string;

  @Column()
  difficulty: string;

  @Column()
  totalQuestions: number;

  @Column()
  correctAnswers: number;

  @Column('float')
  scorePercent: number;

  @Column({ nullable: true })
  timeSpentSeconds: number;

  @CreateDateColumn()
  createdAt: Date;

  @OneToMany(() => QuestionResult, (qr) => qr.session, {
    cascade: true,
    eager: true,
  })
  questions: QuestionResult[];
}
