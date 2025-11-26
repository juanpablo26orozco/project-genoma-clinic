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
    ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { TumorTypesService } from './tumor-types.service';
import { CreateTumorTypeDto } from './dto/create-tumor-type.dto';
import { UpdateTumorTypeDto } from './dto/update-tumor-type.dto';

@ApiTags('Tipos de Tumor')
@Controller('tumor-types')
export class TumorTypesController {
    constructor(private readonly tumorTypesService: TumorTypesService) {}

    @Post()
    @ApiOperation({ 
        summary: 'Crear nuevo tipo de tumor',
        description: 'Registra un nuevo tipo de tumor en el catálogo'
    })
    @ApiResponse({ status: 201, description: 'Tipo de tumor creado exitosamente' })
    @ApiResponse({ status: 400, description: 'Datos inválidos' })
    @ApiResponse({ status: 409, description: 'Ya existe un tipo de tumor con ese nombre' })
    create(@Body() createTumorTypeDto: CreateTumorTypeDto) {
        return this.tumorTypesService.create(createTumorTypeDto);
    }

    @Get()
    @ApiOperation({ 
        summary: 'Listar todos los tipos de tumor',
        description: 'Obtiene el catálogo completo de tipos de cáncer'
    })
    @ApiResponse({ status: 200, description: 'Lista de tipos de tumor' })
    findAll() {
        return this.tumorTypesService.findAll();
    }

    @Get(':id')
    @ApiOperation({ 
        summary: 'Obtener tipo de tumor por ID',
        description: 'Busca un tipo de tumor específico'
    })
    @ApiParam({ 
        name: 'id', 
        description: 'ID del tipo de tumor',
        example: 1,
        type: String
    })
    @ApiResponse({ status: 200, description: 'Tipo de tumor encontrado' })
    @ApiResponse({ status: 404, description: 'Tipo de tumor no encontrado' })
    findOne(@Param('id') id: string) {
        return this.tumorTypesService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ 
        summary: 'Actualizar tipo de tumor',
        description: 'Modifica los datos de un tipo de tumor existente'
    })
    @ApiParam({ 
        name: 'id', 
        description: 'ID del tipo de tumor',
        example: 1,
        type: String
    })
    @ApiResponse({ status: 200, description: 'Tipo de tumor actualizado' })
    @ApiResponse({ status: 404, description: 'Tipo de tumor no encontrado' })
    @ApiResponse({ status: 409, description: 'Conflicto con nombre duplicado' })
    update(
        @Param('id') id: string,
        @Body() updateTumorTypeDto: UpdateTumorTypeDto,
    ) {
        return this.tumorTypesService.update(id, updateTumorTypeDto);
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiOperation({ 
        summary: 'Eliminar tipo de tumor',
        description: 'Elimina un tipo de tumor del catálogo'
    })
    @ApiParam({ 
        name: 'id', 
        description: 'ID del tipo de tumor',
        example: 1,
        type: String
    })
    @ApiResponse({ status: 204, description: 'Tipo de tumor eliminado' })
    @ApiResponse({ status: 404, description: 'Tipo de tumor no encontrado' })
    remove(@Param('id') id: string) {
        return this.tumorTypesService.remove(id);
    }
}