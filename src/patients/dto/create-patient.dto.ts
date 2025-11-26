import { ApiProperty } from '@nestjs/swagger';
import {IsString,IsNotEmpty,IsDateString,IsEnum,IsOptional } from 'class-validator';

export class CreatePatientDto {

    @ApiProperty({ example: 'María', description: 'Nombre del paciente' })
    @IsString()
    @IsNotEmpty()
    firstName: string;  

    @ApiProperty({ example: 'González', description: 'Apellido del paciente' })
    @IsString()
    @IsNotEmpty()
    lastName: string;   

    @ApiProperty({ example: '1975-03-15', description: 'Fecha de nacimiento' })
    @IsDateString()
    @IsNotEmpty()
    birthDate: string;  

    @ApiProperty({ example: 'Femenino', enum: ['Masculino', 'Femenino', 'Otro'] })
    @IsEnum(['Masculino', 'Femenino', 'Otro'])
    gender: string; 
    
    @ApiProperty({ 
        example: 'Activo', 
        enum: ['Activo', 'Seguimiento', 'Inactivo', 'Fallecido'],
        required: false 
    })
    @IsOptional()
    @IsEnum(['Activo', 'Seguimiento', 'Inactivo', 'Fallecido'])
    status?: string;

}