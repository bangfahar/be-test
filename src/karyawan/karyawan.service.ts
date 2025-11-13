import { BadRequestException, HttpStatus, Injectable, InternalServerErrorException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateKaryawanDTO, DeleteKaryawanDTO, FindAllKaryawanDto, UpdateKaryawanDTO } from './dto/karyawan.dto';
import { ApiBearerAuth } from '@nestjs/swagger';

@ApiBearerAuth()
@Injectable()
export class KaryawanService {

    constructor(private prisma: PrismaService) { }

    async getAll() {
        return await this.prisma.karyawan.findMany()
    }

    async findAll(query: FindAllKaryawanDto) {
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
                this.prisma.karyawan.findMany({
                    where: {
                        OR: [
                            { nama_karyawan: { contains: search, mode: 'insensitive' } },
                            { code_karyawan: { contains: search, mode: 'insensitive' } },
                        ],
                        is_deleted: 0,
                    },
                    orderBy: {
                        created_date: 'asc',
                    },
                    skip,
                    take,
                }),
                this.prisma.karyawan.count({
                    where: {
                        OR: [
                            { nama_karyawan: { contains: search, mode: 'insensitive' } },
                            { code_karyawan: { contains: search, mode: 'insensitive' } },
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

            response.message = 'Karayawan Data.';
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

    async findOne(id: string) {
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
            const res = await this.prisma.karyawan.findUnique({
                where: { id, is_deleted: 0 },
            });

            if (!res) {
                response.status = HttpStatus.NOT_FOUND;
                response.message = 'No data found.';
                response.data = res;
            } else {
                response.message = 'Employee Data.';
                response.data = res;
            }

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

    async getById(body: any) {
        const { id } = body
        return await this.prisma.karyawan.findUnique({ where: { id } })
    }

    async create(body: CreateKaryawanDTO, context) {
        try {
            const { name, code } = body
            let result = await this.prisma.karyawan.create({
                data: {
                    nama_karyawan: name,
                    code_karyawan: code,
                    created_by: context.username
                }
            })
            return {
                status: HttpStatus.OK,
                message: 'Successfully Create Data Karyawan',
                data: {
                    result: result,
                }
            }
        } catch (error) {
            console.log(error)
            throw new InternalServerErrorException('Failed to create data karyawan');
        }
    }

    async update(id: string, body: CreateKaryawanDTO, context) {
        try {
            const { name, code } = body
            let result = await this.prisma.karyawan.update({
                data: {
                    nama_karyawan: name,
                    code_karyawan: code,
                    update_by: context.username,
                    update_date: new Date(),
                }, where: { id }
            })
            return {
                status: HttpStatus.OK,
                message: 'Successfully Updata Data Karyawan',
                data: {
                    result: result,
                }
            }
        } catch (error) {
            console.log(error)

            throw new InternalServerErrorException('Failed to update data karyawan');
        }
    }

    async delete(id: string, context) {
        try {
            const check = await this.prisma.users.findFirst({ where: { karyawan_id: id } })
            if (check) {
                throw new BadRequestException('Karyawan Has Been User')
            }
            const result = await this.prisma.karyawan.update({
                data: {
                    delete_by: context.username,
                    delete_date: new Date(),
                    is_deleted: 1
                }, where: { id }
            })
            return {
                status: HttpStatus.OK,
                message: 'Successfully Delete Data Karyawan',
                data: {
                    result: result,
                }
            }
        } catch (error) {
            console.log(error)
            if (error instanceof BadRequestException) {
                throw error;
            }

            throw new InternalServerErrorException('Failed to delete data karyawan');
        }
    }

    async getReportEmployee() {
        let data = await this.prisma.$queryRaw`SELECT fahar.get_report_employee_v2()` as any
        let datas = data[0].get_report_employee_v2
        return datas
    }
}
