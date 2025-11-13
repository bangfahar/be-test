import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger"
import { IsNotEmpty, IsString } from "class-validator"
import Joi from "joi"
import { JoiSchema } from "nestjs-joi"

export class GetKaryawanId {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    id: string
}

export class CreateKaryawanDTO {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    name: string

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    code: string
}
export class UpdateKaryawanDTO {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    id: string

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    nama_karyawan: string

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    code_karyawan: string
}
export class DeleteKaryawanDTO {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    id: string
}

export class FindAllKaryawanDto {
    @ApiPropertyOptional()
    @JoiSchema(Joi.string().default(' '))
    search: string;

    @ApiPropertyOptional()
    @JoiSchema(Joi.number())
    page: number = 1;

    @ApiPropertyOptional()
    @JoiSchema(Joi.number())
    limit: number = 20;
}