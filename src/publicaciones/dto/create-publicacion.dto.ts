import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class PublicacionDto {

    @ApiProperty({description: "titulo de la publiacion"})
    @IsNotEmpty()
    @IsString()
    titulo!: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    descripcion!: string

    @ApiProperty()
    @IsOptional()
    @IsString()
    imagenUrl?: string

    @ApiProperty()
    @IsOptional()
    @IsBoolean()
    estado?: boolean
}