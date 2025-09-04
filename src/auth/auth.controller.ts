import { Body, Controller, Get, Query } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly authservice:AuthService){}


  @Get()
  login(
    @Body('email') email: string,
    @Body('password') password: string,
  ) {
    return this.authservice.login(email, password);
  }

}
