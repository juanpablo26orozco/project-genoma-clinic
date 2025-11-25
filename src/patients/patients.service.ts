import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Patient } from './entities/patient.entity';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class PatientsService {
  constructor(
    @InjectRepository(Patient)
    private patientsRepository: Repository<Patient>,
  ) {}

  // CREATE "paciente"
  async create(createPatientDto: CreatePatientDto): Promise<Patient> {
    const patient = this.patientsRepository.create({
      id: uuidv4(),
      ...createPatientDto,
      status: createPatientDto.status || 'Activo',
    });

    return await this.patientsRepository.save(patient);
  }

  // LIST "paciente"
  async findAll(): Promise<Patient[]> {
    return await this.patientsRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  // SEARCH "paciente"
  async findOne(id: string): Promise<Patient> {
    const patient = await this.patientsRepository.findOne({
      where: { id },
    });

    if (!patient) {
      throw new NotFoundException(`Paciente con ID ${id} no encontrado`);
    }

    return patient;
  }

  // UPDATE "paciente"
  async update(id: string, updatePatientDto: UpdatePatientDto): Promise<Patient> {
    const patient = await this.findOne(id);

    Object.assign(patient, updatePatientDto);

    return await this.patientsRepository.save(patient);
  }

  // DESACTIVATE "paciente"
  async deactivate(id: string): Promise<Patient> {
    const patient = await this.findOne(id);
    patient.status = 'Inactivo';
    return await this.patientsRepository.save(patient);
  }

  // DELETE "paciente"
  async remove(id: string): Promise<void> {
    const patient = await this.findOne(id);
    await this.patientsRepository.remove(patient);
  }
}
