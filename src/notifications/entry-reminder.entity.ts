import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

/** Standard-Erinnerungszeit (Schweizer Zeit); eingeschaltet wird erst auf Zustimmung. */
export const DEFAULT_REMINDER_TIME = '17:30';

/** Standard-Wochentage der Erinnerung (ISO: 1 = Montag ... 7 = Sonntag). */
export const DEFAULT_REMINDER_WEEKDAYS = [1, 2, 3, 4, 5];

@Entity('entry_reminders')
export class EntryReminderEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid', unique: true })
  userId: string;

  @Column({ default: false })
  enabled: boolean;

  // Format "HH:mm", ausgewertet in Europe/Zurich.
  @Column({ default: DEFAULT_REMINDER_TIME })
  reminderTime: string;

  @Column({ default: 'Europe/Zurich' })
  timezone: string;

  // Wochentage, an denen erinnert wird (ISO: 1 = Montag ... 7 = Sonntag),
  // siehe migrations/021.
  @Column('smallint', { array: true, default: () => "'{1,2,3,4,5}'" })
  weekdays: number[];

  @Column({ type: 'timestamp', nullable: true })
  lastSentAt: Date | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
