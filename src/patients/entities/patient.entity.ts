import {
  Entity,
  Column,
  PrimaryColumn,
  CreateDateColumn,
  UpdateDateColumn
} from 'typeorm';

@Entity('patients')//Name of the table
export class Patient{
    @PrimaryColumn('uuid')
    id: string;

    @Column({ name: 'first_name', length: 100 })
    firstName: string;
    
    @Column({ name: 'last_name', length: 100 })
    lastName: string;
    
    @Column({ name: 'birth_date', type: 'date' })
    birthDate: Date;
    
    @Column({
      type: 'enum',
      enum: ['Masculino', 'Femenino', 'Otro'],
    })
    gender: string;
  
    @Column({
      type: 'enum',
      enum: ['Activo', 'Seguimiento', 'Inactivo', 'Fallecido'],
      default: 'Activo',
    })
    status: string;
  
    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;
  
    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;
}