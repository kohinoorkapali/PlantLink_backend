import { IsEmail, IsIn, IsNotEmpty, IsString, Matches, MinLength, ValidateIf, IsOptional } from "class-validator";

const roles = ['customer', 'nurseryOwner']
export class CreateUserDto {
    @IsString()
    @Matches(/\S/, {message: "You must enter full name"})
    fullName :string;

    @IsEmail({}, {message:"Please eneter a vavlid email"})
    email:string;

    @IsString()
    @MinLength(6, {message: "Password must be at aleast 6 characters"})
    @Matches(/\S/, {message:"Password cannot be only spaces"})
    password:string;

    @IsString()
    @IsNotEmpty({message:"You must confirm your passeord"})
    confirmPassword:string;

    @IsIn(roles, {message:"Role must be either customer or Nursery Owner"})
    role:string;

    @ValidateIf((dto)=> dto.role ==='nurseryOwner')
    @IsString()
    @Matches(/\S/, {message:"Nursery name is required for nursery owners"})
    nurseryName?:string;

    @IsOptional()
    @IsString()
    nurseryLocation? :string;

    @IsOptional()
    @IsString()
    phoneNumber?: string;

}
