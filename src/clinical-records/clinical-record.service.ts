import {
    Injectable,
    NotFoundException,
    BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClinicalRecord } from './entities/clinical-record.entity';
import { CreateClinicalRecordDto } from './dto/create-clinical-record.dto';
import { UpdateClinicalRecordDto } from './dto/update-clinical-record.dto';
import { v4 as uuidv4 } from 'uuid';
import { PatientsService } from '../patients/patients.service';
import { TumorTypesService } from '../tumor-types/tumor-types.service';


@Injectable()
export class  ClinicalRecordsService{
    constructor(
        @InjectRepository(ClinicalRecord)
        private clinicalRecordsRepository  : Repository<ClinicalRecord>,
        private patientService: PatientsService,
        private tumorTypeService: TumorTypesService,  
    ){}

    async create(
        createClinicalRecordDto: CreateClinicalRecordDto,
    ): Promise<ClinicalRecord>{
        const patient = await this.patientService.findOne(
            createClinicalRecordDto.patientId,
        );
        if(!patient){
            throw new NotFoundException(
                `Paciente con ID ${createClinicalRecordDto.patientId} no encontrado`,
            );
        }

        const tumorType = await this.tumorTypeService.findOne(
            String(createClinicalRecordDto.tumorTypeId),
        );
        if(!tumorType){
            throw new NotFoundException(
                `Tipo de tumor con ID ${createClinicalRecordDto.tumorTypeId} no encontrado`,
            );
        }

        const clinicalRecord = this.clinicalRecordsRepository.create({
            id: uuidv4(),
            ...createClinicalRecordDto,
        });

        return await this.clinicalRecordsRepository.save(clinicalRecord);
    }

    async findAll(): Promise<ClinicalRecord[]>{
        return await this.clinicalRecordsRepository.find({
            relations: ['patient', 'tumorType'],
            order: { diagnosisDate: 'DESC' },
        });
    }

    async findOne(id: string): Promise<ClinicalRecord>{
        const clinicalRecord = await this.clinicalRecordsRepository.findOne({
            where: { id },
            relations: ['patient', 'tumorType'],
        });

        if (!clinicalRecord) {
            throw new NotFoundException(
                `Clinical record with ID ${id} not found`,
            );
        }

        return clinicalRecord;
    }

    async findByPatient(patientId: string): Promise<ClinicalRecord[]>{
        await this.patientService.findOne(patientId);

        return await this.clinicalRecordsRepository.find({
            where: { patientId },
            relations: ['tumorType'],
            order: { diagnosisDate: 'DESC' },
        });
    }

    async update(
        id: string,
        updateClinicalRecordDto:UpdateClinicalRecordDto,
    ): Promise<ClinicalRecord>{
        const clinicalRecord = await this.findOne(id);

        if (updateClinicalRecordDto.patientId) {
            await this.patientService.findOne(updateClinicalRecordDto.patientId);
        }

        if (updateClinicalRecordDto.tumorTypeId) {
            await this.tumorTypeService.findOne(
                String(updateClinicalRecordDto.tumorTypeId),
            );
        }

        Object.assign(clinicalRecord, updateClinicalRecordDto);
        return await this.clinicalRecordsRepository.save(clinicalRecord);
    }

    async remove(id: string):Promise<void>{
        const clinicalRecord = await this.findOne(id);
        await this.clinicalRecordsRepository.remove(clinicalRecord);
    }
}