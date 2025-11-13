import { Controller, Get } from '@nestjs/common';
import { JabatanService } from './jabatan.service';
import { Public } from 'src/shared/utils/constant';
import { ApiBearerAuth } from '@nestjs/swagger';

@ApiBearerAuth()
@Controller('jabatan')
export class JabatanController {

    constructor(private jabatanService: JabatanService) { }

    @Public()
    @Get('getAll')
    async getAll(
    ) {
        return this.jabatanService.getAll();
    }
}
