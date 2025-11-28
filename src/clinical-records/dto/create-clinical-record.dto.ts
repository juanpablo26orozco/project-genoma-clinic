import { ApiProperty } from '@nestjs/swagger';
import {
    IsString,
    IsNotEmpty,
    IsDateString,
    IsUUID,
    IsInt,
    IsOptional,
    MinLength,
    MaxLength,
    isNotEmpty,
} from 'class-validator';
import { ServerDescription } from 'typeorm';

export class CreateClinicalRecordDto{
    @ApiProperty({
        description: 'uuid del paciente',
        example: 'abc-123-def-456',
    })
    @IsUUID()
    @IsNotEmpty({message: 'El ID del paciente es obligatorio'})
    patientId: string;

    @ApiProperty({
        description: 'digite el id dle tipo del tumor',
        example: '1'
    })
    @IsInt({message: 'El ID del tipo de tumor debe ser un número entero'})
    @IsNotEmpty({ message: 'El tipo de tumor es obligatorio' })
    tumorTypeId: number

    @ApiProperty({
        description: 'Fecha del diagnóstico',
        example: '2024-01-15',
    })
    @IsDateString({}, { message: 'Formato de fecha inválido. Use YYYY-MM-DD' })
    diagnosisDate: string;

    @ApiProperty({
        description: 'Estadio del cáncer',
        example: 'IIA',
        minLength: 1,
        maxLength: 10,
    })
    @IsString()
    @IsNotEmpty({ message: 'El estadio es obligatorio' })
    @MinLength(1)
    @MaxLength(10)
    stage: string;

    @ApiProperty({
        description: 'Protocolo de tratamiento',
        example: 'Quimioterapia AC-T + Trastuzumab',
        required: false,
    })
    @IsOptional()
    @IsString()
    treatmentProtocol?: string;

    @ApiProperty({
        description: 'Notas adicionales',
        required: false,
    })  
    @IsOptional()
    @IsString()
    notes?: string;
}
