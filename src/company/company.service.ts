import { HttpStatus, Injectable, InternalServerErrorException } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateDTO, FindAllCompaniesDto, GetId, UpdateDTO } from './dto/company.dto';

@ApiBearerAuth()
@Injectable()
export class CompanyService {

    constructor(private prisma: PrismaService) { }

    async getAll() {
        return await this.prisma.company.findMany();
    }

    async findAll(query: FindAllCompaniesDto) {
        const response: {
            status: number;
            message: string;
            data: object[] | null;
            meta: object;
        } = {
            status: HttpStatus.OK,
            message: '',
            data: null,
            meta: {},
        };

        try {
            const { search, page = 1, limit = 20 } = query;

            const { skip, take } = {
                skip: (page - 1) * limit,
                take: Number(limit),
            };

            const [result, count] = await this.prisma.$transaction([
                this.prisma.company.findMany({
                    where: {
                        OR: [
                            { nama_company: { contains: search, mode: 'insensitive' } },
                            { code_company: { contains: search, mode: 'insensitive' } },
                        ],
                        is_deleted: 0,
                    },
                    orderBy: {
                        created_date: 'asc',
                    },
                    skip,
                    take,
                }),
                this.prisma.company.count({
                    where: {
                        OR: [
                            { nama_company: { contains: search, mode: 'insensitive' } },
                            { code_company: { contains: search, mode: 'insensitive' } },
                        ],
                        is_deleted: 0,
                    },
                }),
            ]);

            const meta: {
                page: number;
                limit: number;
                total_data_page: number;
                total_data: number;
            } = {
                page: +page,
                limit: +limit,
                total_data_page: Math.ceil(count / limit),
                total_data: count ? count : 0,
            };

            // const res = await this.prisma.company.findMany({
            //   where: { is_deleted: 0 },
            // });

            response.message = 'Companies Data.';
            response.data = result;
            response.meta = meta;

            return response;
        } catch (error) {
            response.status = HttpStatus.INTERNAL_SERVER_ERROR;
            if (error instanceof Error) {
                response.message = error.message ?? 'Internal Server Error.';
            } else {
                response.message = 'Internal Server Error.';
            }

            return response;
        }
    }

    async getById(body: GetId) {
        const { id } = body
        return await this.prisma.company.findUnique({ where: { id } })
    }

    async create(body: CreateDTO, context) {
        const response: {
            status: number;
            message: string;
            data: object | null;
        } = {
            status: HttpStatus.OK,
            message: '',
            data: null,
        };
        try {
            const { name, code } = body
            let result = await this.prisma.company.create({
                data: {
                    nama_company: name,
                    code_company: code,
                    created_by: context.username
                }
            })
            return {
                status: HttpStatus.OK,
                message: 'Successfully Create Company',
                data: {
                    result: result,
                }
            }
        } catch (error) {
            console.log(error)
            throw new InternalServerErrorException('Failed to create data company');
        }
    }

    async update(id : string, body: CreateDTO, context) {
        try {
            const { name, code } = body
            let result = await this.prisma.company.update({
                data: {
                    nama_company: name,
                    code_company: code,
                    update_date: new Date(),
                    update_by: context.username
                }, where: { id }
            })
            return {
                status: HttpStatus.OK,
                message: 'Successfully Update Company',
                data: {
                    result: result,
                }
            }
        } catch (error) {
            console.log(error)

            throw new InternalServerErrorException('Failed to update data company');
        }
    }

    async delete(id: string, context) {
        try {
            const result = await this.prisma.company.update({
                data: {
                    delete_by: context.username,
                    delete_date: new Date(),
                    is_deleted: 1
                }, where: { id }
            })
            return {
                status: HttpStatus.OK,
                message: 'Successfully Delete Data Company',
                data: {
                    result: result,
                }
            }
        } catch (error) {
            console.log(error)

            throw new InternalServerErrorException('Failed to delete data company');
        }
    }
}
