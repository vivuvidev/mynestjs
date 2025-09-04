import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Profile } from './profile.entity';

@Injectable()
export class ProfileService {
    constructor(
        @InjectRepository(Profile)
        private profileRepository:Repository<Profile>
    ){}
    

async getProfileById(id: number) {
    const profile = await this.profileRepository.find();

    if (!profile) {
        throw new Error(`Profile with id ${id} not found`);
    }
    console.log(profile)

    return 'hello'
}

}
