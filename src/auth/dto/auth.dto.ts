import { ApiProperty } from "@nestjs/swagger"
import { IsArray, IsNotEmpty, IsString } from "class-validator"
import * as Joi from "joi"
import { JoiSchema } from "nestjs-joi"

export class LoginAuthDto {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    username: string

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    password: string
}

export class RegisterAuthDto {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    nama: string

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    username: string
    
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    password: string

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    confirm_password: string
    
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    email: string

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    jabatan: string

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    company: string

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    no_telp: string

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    alamat: string

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    kota: string

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    provinsi: string

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @JoiSchema(
        Joi.string().required()
    )
    negara: string
    
}