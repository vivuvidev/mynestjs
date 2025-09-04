import { Controller, Get, Param } from '@nestjs/common';
import { ProfileService } from './profile.service';

@Controller('profile')
export class ProfileController {
    constructor(private readonly profileservice: ProfileService) { }


    @Get(":id")
    getProfile(@Param('id') id:number) {
        return this.profileservice.getProfileById(id)
    }
}
