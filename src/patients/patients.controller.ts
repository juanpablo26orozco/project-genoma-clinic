import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PatientsService } from './patients.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';

@ApiTags('Pacientes') // Agrupa en Swagger
@Controller('patients') // Ruta base: /patients
export class PatientsController {
  constructor(private readonly patientsService: PatientsService) {}

  // POST /patients
  @Post('create')
  @ApiOperation({ summary: 'Crear nuevo paciente' })
  @ApiResponse({ status: 201, description: 'Paciente creado exitosamente' })
  create(@Body() createPatientDto: CreatePatientDto) {
    return this.patientsService.create(createPatientDto);
  }

  // GET /patients
  @Get('read-all')
  @ApiOperation({ summary: 'Obtener todos los pacientes' })
  @ApiResponse({ status: 200, description: 'Lista de pacientes' })
  findAll() {
    return this.patientsService.findAll();
  }

  // GET /patients/:id
  @Get('read/:id')
  @ApiOperation({ summary: 'Obtener paciente por ID' })
  @ApiResponse({ status: 200, description: 'Paciente encontrado' })
  @ApiResponse({ status: 404, description: 'Paciente no encontrado' })
  findOne(@Param('id') id: string) {
    return this.patientsService.findOne(id);
  }

  // PATCH /patients/:id
  @Patch('update/:id')
  @ApiOperation({ summary: 'Actualizar paciente' })
  update(@Param('id') id: string, @Body() updatePatientDto: UpdatePatientDto) {
    return this.patientsService.update(id, updatePatientDto);
  }

  // PATCH /patients/:id/deactivate
  @Patch(':id/deactivate')
  @ApiOperation({ summary: 'Desactivar paciente' })
  deactivate(@Param('id') id: string) {
    return this.patientsService.deactivate(id);
  }

  // DELETE /patients/:id
  @Delete('delete/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar paciente' })
  remove(@Param('id') id: string) {
    return this.patientsService.remove(id);
  }
}
