import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClinicalRecordsService } from './clinical-record.service';
import { ClinicalRecordsController } from './clinical-record.controller';
import { ClinicalRecord } from './entities/clinical-record.entity';
import { PatientsModule } from '../patients/patients.modules';
import { TumorTypesModule } from '../tumor-types/tumor-types.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([ClinicalRecord]),
        PatientsModule, //ADD (to use PatientsService)
        TumorTypesModule, //ADD (to use TumorTypesService)
    ],
    controllers: [ClinicalRecordsController],
    providers: [ClinicalRecordsService],
})
export class ClinicalRecordsModule {}
