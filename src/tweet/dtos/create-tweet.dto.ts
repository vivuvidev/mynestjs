import {  IsDate, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from "class-validator";




export class CreateTweetDto {

    @IsString()
    @IsNotEmpty()
    text: string;
    @IsString()
    @IsOptional()
    image?: string;
    @IsNotEmpty()
    @IsInt()
    userId:number

}   