import {ApiProperty} from '@nestjs/swagger';
import {IsString,IsNotEmpty,IsDateString,IsEnum,IsOptional, MinLength, MaxLength } from 'class-validator';

export class CreateTumorTypeDto{

    @ApiProperty({
        description: 'Nombre del tipo de tumor',
        example: 'Cancer de mama',
        minLength: 3,
        maxLength: 150,    
    })
    @IsString()
    @IsNotEmpty({message: 'El nombre es obligatorio'})
    @MinLength(3,{message: 'El hombre dece tener al menos 3 caracteres'})
    @MaxLength(150,{message: 'El nombre no puede exceder 150 caracteres'})
    name: string;

    @ApiProperty({
        description: 'Sistema que afecta el tumor',
        example: 'Cancer de mama',
        minLength:3,
        maxLength:100,
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(3, {message: 'El nombre del sistema no puede ser menor a 3 caractere'})
    @MaxLength(100,{message: 'El nombre del sistema no debe exceder los 100 caracteres'})
    systemAffected: string;

    @ApiProperty({
        description: 'Descripcion del tipo de tumor',
        example: 'Tumor Maligno en Tejido Mamario',
        required: true,
    })
    @IsString()
    @IsNotEmpty()
    description: string;

}
