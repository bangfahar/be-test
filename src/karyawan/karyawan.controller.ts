import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { KaryawanService } from './karyawan.service';
import { Public } from 'src/shared/utils/constant';
import { JoiPipe } from 'nestjs-joi';
import { CreateKaryawanDTO, FindAllKaryawanDto, GetKaryawanId, UpdateKaryawanDTO } from './dto/karyawan.dto';
import { ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/guards/jwt-auth';

@ApiBearerAuth()
@Controller('employees')
export class KaryawanController {
    constructor(private karyawanService: KaryawanService) { }

    @Public()
    @Get('getAll')
    async getAll(
    ) {
        return this.karyawanService.getAll();
    }

    @UseGuards(JwtAuthGuard)
    @Get('findEmployee')
    async findAll(@Query(JoiPipe) query: FindAllKaryawanDto) {
        return this.karyawanService.findAll(query);
    }

    @UseGuards(JwtAuthGuard)
    @Get('/findEmployee/:id')
    async findOne(@Param('id') id: string) {
        return this.karyawanService.findOne(id);
    }

    @UseGuards(JwtAuthGuard)
    @Post('getById')
    async getById(@Body(JoiPipe) body: GetKaryawanId) {
        return this.karyawanService.getById(body)
    }

    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Post('/create')
    async create(
        @Body(JoiPipe) body: CreateKaryawanDTO,
        @Req() context: Request
    ) {
        const data = (context as any)?.user ?? '';
        return this.karyawanService.create(body, data)
    }

    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Patch('/update/:id')
    async update(
        @Param('id') id: string,
        @Body(JoiPipe) body: CreateKaryawanDTO,
        @Req() context: Request
    ) {
        const data = (context as any)?.user ?? '';
        return this.karyawanService.update(id, body, data)
    }

    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Delete('/remove/:id')
    async delete(
        @Param('id') id: string,
        @Req() context: Request
    ) {
        const data = (context as any)?.user ?? '';
        return this.karyawanService.delete(id, data)
    }

    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Get('getReportEmployee')
    async getReportEmployee() {
        return this.karyawanService.getReportEmployee();
    }
}
