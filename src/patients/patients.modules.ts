import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PatientsService } from './patients.service';
import { PatientsController } from './patients.controller';
import { Patient } from './entities/patient.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Patient]), // Registra la entidad
  ],
  controllers: [PatientsController],
  providers: [PatientsService],
  exports: [PatientsService], // Para usar en otros módulos si es necesario
})
export class PatientsModule {}