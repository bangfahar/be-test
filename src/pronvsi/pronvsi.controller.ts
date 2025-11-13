import { Controller, Get } from '@nestjs/common';
import { PronvsiService } from './pronvsi.service';
import { Public } from 'src/shared/utils/constant';
import { ApiBearerAuth } from '@nestjs/swagger';

@ApiBearerAuth()
@Controller('provinsi')
export class PronvsiController {
    constructor(private provinsiService: PronvsiService) { }
    
    @Public()
    @Get('getAll')
    async getAll(
    ) {
        return this.provinsiService.getAll();
    }
}
