import { Controller, Get } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { KotaService } from './kota.service';
import { Public } from 'src/shared/utils/constant';

@ApiBearerAuth()
@Controller('kota')
export class KotaController {

    constructor(private kotaService: KotaService) { }

    @Public()
    @Get('getAll')
    async getAll(
    ) {
        return this.kotaService.getAll();
    }

}
