import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    Query,
    HttpCode,
    HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { ClinicalRecordsService } from './clinical-record.service';
import { CreateClinicalRecordDto } from './dto/create-clinical-record.dto';
import { UpdateClinicalRecordDto } from './dto/update-clinical-record.dto';

@ApiTags('Historias Clínicas')
@Controller('clinical-records')
export class ClinicalRecordsController {
    constructor(
        private readonly clinicalRecordsService: ClinicalRecordsService,
    ) {}

    @Post()
    @ApiOperation({
        summary: 'Crear nueva historia clínica',
        description: 'Registra un diagnóstico de cáncer para un paciente',
    })
    @ApiResponse({ status: 201, description: 'Historia clínica creada' })
    @ApiResponse({ status: 400, description: 'Datos inválidos' })
    @ApiResponse({ status: 404, description: 'Paciente o tipo de tumor no encontrado' })
    create(@Body() createClinicalRecordDto: CreateClinicalRecordDto) {
        return this.clinicalRecordsService.create(createClinicalRecordDto);
    }

    @Get()
    @ApiOperation({
        summary: 'Listar todas las historias clínicas',
        description: 'Obtiene todas las historias clínicas con paciente y tipo de tumor',
    })
    @ApiQuery({
        name: 'patientId',
        required: false,
        description: 'Filtrar por ID de paciente',
    })
    @ApiResponse({ status: 200, description: 'Lista de historias clínicas' })
    findAll(@Query('patientId') patientId?: string) {
        if (patientId) {
        return this.clinicalRecordsService.findByPatient(patientId);
        }
        return this.clinicalRecordsService.findAll();
    }

    @Get(':id')
    @ApiOperation({
        summary: 'Obtener historia clínica por ID',
        description: 'Busca una historia clínica específica',
    })
    @ApiParam({
        name: 'id',
        description: 'UUID de la historia clínica',
        example: 'abc-123-def-456',
    })
    @ApiResponse({ status: 200, description: 'Historia clínica encontrada' })
    @ApiResponse({ status: 404, description: 'Historia clínica no encontrada' })
    findOne(@Param('id') id: string) {
        return this.clinicalRecordsService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({
        summary: 'Actualizar historia clínica',
        description: 'Modifica los datos de una historia clínica existente',
    })
    @ApiParam({
        name: 'id',
        description: 'UUID de la historia clínica',
        example: 'abc-123-def-456',
    })
    @ApiResponse({ status: 200, description: 'Historia clínica actualizada' })
    @ApiResponse({ status: 404, description: 'Historia clínica no encontrada' })
    update(
        @Param('id') id: string,
        @Body() updateClinicalRecordDto: UpdateClinicalRecordDto,
    ) {
        return this.clinicalRecordsService.update(id, updateClinicalRecordDto);
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiOperation({
        summary: 'Eliminar historia clínica',
        description: 'Elimina una historia clínica del sistema',
    })
    @ApiParam({
        name: 'id',
        description: 'UUID de la historia clínica',
        example: 'abc-123-def-456',
    })
    @ApiResponse({ status: 204, description: 'Historia clínica eliminada' })
    @ApiResponse({ status: 404, description: 'Historia clínica no encontrada' })
    remove(@Param('id') id: string) {
        return this.clinicalRecordsService.remove(id);
    }
}
