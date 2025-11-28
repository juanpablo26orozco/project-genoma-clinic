import { CreateClinicalRecordDto } from './create-clinical-record.dto';
import { PartialType } from '@nestjs/mapped-types';

export class UpdateClinicalRecordDto extends PartialType(CreateClinicalRecordDto){}
    