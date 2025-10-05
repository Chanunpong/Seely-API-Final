import { User } from '@app/users/entities/user.entity';
import { Series } from '@app/series/entities/series.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';

@Entity({ name: 'series_reviews' })
@Unique(['series', 'reviewer']) // 1 serie 1 rating 1 viewer
export class SeriesReview {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Series)
  @JoinColumn({ name: 'series_id', referencedColumnName: 'id' })
  series: Series;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'reviewer_id', referencedColumnName: 'id' })
  reviewer: User;

  @Column({ name: 'rating', type: 'decimal', precision: 4, scale: 2 })
  rating: number; //for support 00.00-10.00

  @Column({ name: 'comment', type: 'text', nullable: true })
  comment: string;

  @Column({ name: 'created_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({ name: 'updated_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  updatedAt: Date;
}