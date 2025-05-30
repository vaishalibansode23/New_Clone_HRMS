import { IsString } from "class-validator";

export class DocumentationDto {
    @IsString()
    adharCard!: string;

    @IsString()
    panCard!: string;

    @IsString()
    bankBook!: string;

    @IsString()
    bankAccNo!: string;

    @IsString()
    bankIfscNo!: string;

    @IsString()
    xStandardMarksheet!: string;

    @IsString()
    xiiStandardMarksheet!: string;

    @IsString()
    degree!: string;

    @IsString()
    experinceLetter?: string;

    @IsString()
    photo!: string;
}