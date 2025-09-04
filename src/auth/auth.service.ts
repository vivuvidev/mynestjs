import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';

export interface loginProps{
    email:string,
    password:string
}
@Injectable()
export class AuthService {
    constructor(
        @Inject(forwardRef(()=>UsersService))
        private readonly userservice:UsersService){}

    isAuthenticated:boolean=false
login(email:string,password:string){



return 'invalid credentials'
}

}
