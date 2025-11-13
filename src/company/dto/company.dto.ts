import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger"
import { IsNotEmpty, IsString } from "class-validator"
import Joi from "joi"
import { JoiSchema } from "nestjs-joi"

export class GetId {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    id: string
}

export class CreateDTO {
    @ApiProperty()
    @JoiSchema(Joi.string().min(2).max(100).required())
    code: string;

    @ApiProperty()
    @JoiSchema(Joi.string().min(2).max(100).required())
    name: string;
}
export class UpdateDTO {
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
    nama_company: string

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    code_company: string
}
export class DeleteDTO {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    id: string
}

export class FindAllCompaniesDto {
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