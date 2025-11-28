import {
    Entity,
    Column,
    PrimaryColumn,
    CreateDateColumn,
    UpdateDateColumn,
    Generated,
} from 'typeorm';


@Entity('tumor_types')
export class TumorType {
    @PrimaryColumn('uuid')
    @Generated('uuid')
    id: string;

    @Column({ length: 150, name: 'name', unique: true })
    name: string;

    @Column({ name: 'system_affected', length: 100 })
    systemAffected: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;


}
