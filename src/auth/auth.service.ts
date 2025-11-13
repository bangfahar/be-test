import { BadRequestException, HttpStatus, Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import moment from 'moment';
import { LoginAuthDto, RegisterAuthDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
    private readonly jwtSecret = process.env.JWT_SECRET ?? 'supersecret'
    constructor(private prisma: PrismaService) { }

    async hashPassword(password: string): Promise<string> {
        const salt = await bcrypt.genSalt();
        return bcrypt.hash(password, salt);
    }

    async register(body: RegisterAuthDto) {
        try {
            console.log('Body: ', body)
            const { nama, username, email, password, confirm_password, jabatan, company, no_telp, alamat, kota, provinsi, negara } = body;

            if (password != confirm_password) {
                throw new BadRequestException('Password dan Confirm Password not exist')
            }

            const existingUserEmail = await this.prisma.users.findUnique({ where: { email } })
            if (existingUserEmail) {
                throw new BadRequestException('Email already exist')
            }
            const existingUserName = await this.prisma.users.findUnique({ where: { username } })
            if (existingUserName) {
                throw new BadRequestException('Username already exist')
            }
            const hashedPassword = await bcrypt.hash(password, 10);

            let idKaryawan = ''
            const checkKaryawan = await this.prisma.karyawan.findFirst({
                where: { nama_karyawan: nama, is_deleted : 0},
                select: {
                    id: true
                }
            })
            console.log('checkKaryawan : ', checkKaryawan?.id)
            await this.prisma.$transaction(async () => {
                if (checkKaryawan) {
                    idKaryawan = checkKaryawan.id
                } else {
                    let createKaryawan = await this.prisma.karyawan.create({
                        data: {
                            nama_karyawan: nama
                        }, select: { id: true }
                    })
                    idKaryawan = createKaryawan.id
                }
                const result = await this.prisma.users.create({
                    data: {
                        nama: nama,
                        username: username,
                        password: hashedPassword,
                        email: email,
                        no_telp: no_telp,
                        alamat: alamat,
                        kota_id: kota,
                        provinsi_id: provinsi,
                        negara_id: negara,
                        karyawan_id: idKaryawan,
                        created_by: username
                    }, select: { id: true }
                });

                await this.prisma.user_company.create({
                    data: {
                        company_id: company,
                        jabatan_id: jabatan,
                        user_id: result.id
                    }
                })
                // for (let a = 0; a < jabatan.length; a++) {
                //     await this.prisma.user_company.create({
                //         data: {
                //             company_id: company[a],
                //             jabatan_id: jabatan[a],
                //             user_id: result.id
                //         }
                //     })
                // }
            })

            return {
                status: HttpStatus.OK,
                message: 'Successfully Register User'
            }
        } catch (error) {
            console.error('Register error:', error);
            if (error instanceof BadRequestException) {
                throw error;
            }

            throw new InternalServerErrorException('Failed to register user');
        }
    }

    async login(body: LoginAuthDto) {
        try {
            const { username, password } = body
            const user = await this.prisma.users.findUnique({ where: { username: username, is_deleted: 0 } });
            if (!user) {
                throw new UnauthorizedException('Invalid credentials');
            }

            const isPasswordValid = await bcrypt.compare(password, user.password);
            if (!isPasswordValid) {
                throw new UnauthorizedException('Invalid credentials');
            }

            const expiresIn = process.env.EXPIRED_IN ?? '3h';
            const keyToken = uuidv4();
            const accessToken = jwt.sign(
                {
                    id: user.id,
                    username: user.username,
                    email: user.email,
                    key_token: keyToken,
                },
                this.jwtSecret,
                {
                    expiresIn: process.env.EXPIRED_IN ?? '3h' as any,
                },
            );
            const duration = parseInt(expiresIn);
            const unit = expiresIn.replace(duration.toString(), '') || 's';
            const expiresAt = moment()
                .add(duration, unit as moment.unitOfTime.DurationConstructor)
                .format('YYYY-MM-DD HH:mm:ss');

            return {
                id: user.id,
                access_token: accessToken,
                token_type: 'Bearer',
                expires_at: expiresAt,
                roles: '',
                companies: '',
            };
        } catch (error) {
            console.log('Login Error : ', error)
            if (error instanceof UnauthorizedException) {
                throw error
            }
            throw new InternalServerErrorException('Failed to login user');
        }
    }
}
