import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CompanyService } from './company.service';
import { Public } from 'src/shared/utils/constant';
import { JwtAuthGuard } from 'src/guards/jwt-auth';
import { JoiPipe } from 'nestjs-joi';
import { CreateDTO, FindAllCompaniesDto, GetId, UpdateDTO } from './dto/company.dto';

@ApiBearerAuth()
@Controller('companies')
export class CompanyController {
    constructor(private companyService: CompanyService) { }

    @Public()
    @Get('getAll')
    async getAll(){
        return this.companyService.getAll();
    }

    @UseGuards(JwtAuthGuard)
    @Get('findCompany')
    async findAll(@Query(JoiPipe) query: FindAllCompaniesDto) {
        return this.companyService.findAll(query);
    }

    @UseGuards(JwtAuthGuard)
    @Post('getById')
    async getById(@Body(JoiPipe) body: GetId) {
        return this.companyService.getById(body)
    }

    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Post('/create')
    create(@Body() dto: CreateDTO, @Req() context: Request) {
        const data = (context as any)?.user ?? '';
        return this.companyService.create(dto, data);
    }

    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Patch('/update/:id')
    async update(
        @Param('id') id: string,
        @Body() dto: CreateDTO,
        @Req() context: Request
    ) {
        const data = (context as any)?.user ?? '';
        return this.companyService.update(id, dto, data)
    }

    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Delete('/remove/:id')
    async delete(
        @Param('id') id: string,
        @Req() context: Request
    ) {
        const data = (context as any)?.user ?? '';
        return this.companyService.delete(id, data)
    }

}
