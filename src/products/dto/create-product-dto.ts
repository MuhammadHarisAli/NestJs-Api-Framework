import { IsDecimal, IsNotEmpty, IsString, Min } from "class-validator";

export class CreateProductDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    description: string;

    @IsDecimal({ decimal_digits: '10,2' })
    @IsNotEmpty()
    @Min(0)
    price: number;
}