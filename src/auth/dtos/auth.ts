import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class SignUpDTO {
    @IsNotEmpty()
    name: string;
  
    @IsEmail()
    email: string;
  
    @IsNotEmpty()
    @MinLength(6)
    password: string;
  }

  
export class SignInDTO {
  @IsEmail()
  email: string;

  @IsNotEmpty()
  password: string;
}

