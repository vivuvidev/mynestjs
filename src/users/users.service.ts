import { forwardRef, Inject, Injectable } from "@nestjs/common";
import { CreateUserDto } from "./dtos/create-user.dto";
import { AuthService } from "src/auth/auth.service";
import { Repository } from "typeorm";
import { User } from "./user.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Profile } from "src/profile/profile.entity";


@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
        @InjectRepository(Profile)
        private profileRepository: Repository<Profile>
    ) { }


    async getAllUsers() {
        const users = await this.userRepository.find()
        if (users.length === 0) return 'no users found'
        return users
    }

    async getUserById(id: number) {
        const user = await this.userRepository.findOneBy({id})
        return user??null
    }

    async createUser(userDto: CreateUserDto) {
        // Create the user object including profile
        let user = this.userRepository.create(userDto)


        // Save user + profile automatically because cascade:true
        const savedUser = await this.userRepository.save(user);

        return savedUser;
    }


    async deleteUser(id: number) {


        let user = this.userRepository.find()

        if (!user) {
            return 'user not found'
        }
        //delete user with the given id
        await this.userRepository.delete(id)
        //delete profile with the given userId
        await this.profileRepository.delete({ user: { id } })
        console.log(user)
    }

}