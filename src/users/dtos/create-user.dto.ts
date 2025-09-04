import { IsArray, IsBoolean, IsEmail, isNotEmpty, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, MinLength } from "class-validator";
import { CreateProfileDto } from "src/profile/dtos/create-profile.dto";
import { CreateTweetDto } from "src/tweet/dtos/create-tweet.dto";


interface usersProps {
    id: number,
    name: string,
    email: string,
    gender: string,
    isMarried: boolean,
}

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
   username:string
    @IsEmail()
    @IsNotEmpty()
    @MaxLength(100)
    email: string;
    @IsNotEmpty()
    @IsString()
    @MinLength(8, { message: "password should be minimum of 8 character" })
    @MaxLength(100)
    password: string
   @IsOptional()
    profile?:CreateProfileDto;
    @IsOptional()
    tweets?:CreateTweetDto;

}