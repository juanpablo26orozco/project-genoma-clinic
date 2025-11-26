import { CreateTumorTypeDto } from './create-tumor-type.dto';
import { PartialType } from '@nestjs/mapped-types';

export class UpdateTumorTypeDto extends PartialType(CreateTumorTypeDto) {}
