import {
    Entity,
    Column,
    PrimaryColumn,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    JoinColumn
} from 'typeorm';
import { Patient } from '../../patients/entities/patient.entity';
import { TumorType } from '../../tumor-types/entities/tumor-types.entity';
import { text } from 'stream/consumers';

@Entity('clinical_records')
export class ClinicalRecord{
    @PrimaryColumn('uuid')
    id: string;
    // RELATIONSHIP: Many medical records belong to ONE patient.
    @ManyToOne(()=>Patient, (patient)=>patient.clinicalRecords,{
        onDelete: 'CASCADE',
    })
    @JoinColumn({name: 'patient_id'})
    patient: Patient;

    @Column({name:'patient_id'})
    patientId:string;

    // RELATIONSHIP: Many medical records have ONE type of tumor.
    @ManyToOne(()=> TumorType)
    @JoinColumn({name: 'tumor_type_id'})
    tumorType: TumorType;

    @Column({name: 'tumor_type_id'})
    tumorTypeId: number;

    @Column({name: 'diagnosis_date'})
    diagnosisDate: Date;

    @Column({name:'stage', length:10})
    stage:string;

    @Column({name: 'treatment_protocol', type: 'text', nullable:true})
    treatmentProtocol:string;

    @Column({ name: 'notes', type: 'text', nullable: true })
    notes: string;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;
}
