import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TumorTypesService } from './tumor-types.service';
import { TumorTypesController } from './tumor-types.controller';
import { TumorType } from './entities/tumor-types.entity';

@Module({
    imports: [TypeOrmModule.forFeature([TumorType])],
    controllers: [TumorTypesController],
    providers: [TumorTypesService],
    exports: [TumorTypesService],
})
export class TumorTypesModule {}