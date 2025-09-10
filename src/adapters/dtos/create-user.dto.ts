// import { IsEmail, IsEnum, IsNotEmpty, IsString } from "class-validator";
import { PartialType } from "@nestjs/mapped-types";

export class CreateUserDto {
    // @IsNotEmpty()
    // @IsString()

    // @IsEmail()
    email: string;

    password: string;
}

export class UpdateUSerDto extends PartialType(CreateUserDto) { }
