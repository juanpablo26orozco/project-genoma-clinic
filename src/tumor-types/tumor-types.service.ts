import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TumorType } from './entities/tumor-types.entity';
import { CreateTumorTypeDto } from './dto/create-tumor-type.dto';
import { UpdateTumorTypeDto } from './dto/update-tumor-type.dto';

@Injectable() 
export class TumorTypesService{
    constructor(
        @InjectRepository(TumorType)
        private tumorTypesRepository: Repository<TumorType>,
    ){}
    
    async create(createTumorTypeDto: CreateTumorTypeDto): Promise<TumorType> {
        const exists = await this.tumorTypesRepository.findOne({
            where: { name: createTumorTypeDto.name },
        });

        if (exists) {
            throw new ConflictException(
                `Ya existe un tipo de tumor con el nombre: ${createTumorTypeDto.name}`,
            );
        }

        const tumorType = this.tumorTypesRepository.create(createTumorTypeDto);
        return await this.tumorTypesRepository.save(tumorType);
    }

    //LIST ALL THE TUMOR TYPES
    async findAll(): Promise<TumorType[]> {
        return await this.tumorTypesRepository.find({
            order: { name: 'ASC' }, //We indicate that we order in ascending order with sql
        });
    }

    //READ tumor type by ID
    async findOne(id: string): Promise<TumorType> {
        const tumorType = await this.tumorTypesRepository.findOne({
            where: { id },
        });

        if (!tumorType) {
            throw new NotFoundException(`Tumor type with ID ${id} not found`);
        }

        return tumorType;
    }

    //UPDATE tumor type
    async update(
        id: string,
        updateTumorTypeDto: UpdateTumorTypeDto,
    ): Promise<TumorType> {
        const tumorType = await this.findOne(id);

        if (
            updateTumorTypeDto.name &&
            updateTumorTypeDto.name !== tumorType.name
        ) {
            const exists = await this.tumorTypesRepository.findOne({
                where: { name: updateTumorTypeDto.name },
            });

            if (exists) {
                throw new ConflictException(
                    `Tumor type with name: ${updateTumorTypeDto.name} already exists`,
                );
            }
        }

        Object.assign(tumorType, updateTumorTypeDto);
        return await this.tumorTypesRepository.save(tumorType);
    }

    // Delete tumor Type
    async remove(id: string): Promise<void> {
        const tumorType = await this.findOne(id);
        await this.tumorTypesRepository.remove(tumorType);
    }
}
